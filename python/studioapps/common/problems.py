"""Errors as RFC 9457 problem details (`application/problem+json`).

Raise `ProblemError` anywhere in request handling. An app makes one `Problems`, with the start of
its problems' addresses, and installs it: it turns that, validation failures and unexpected
exceptions into consistent responses.
"""

from __future__ import annotations

import json
import logging
from collections.abc import Awaitable, Callable
from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse, Response
from starlette.exceptions import HTTPException as StarletteHTTPException

MEDIA_TYPE = "application/problem+json"


class ProblemError(Exception):
    def __init__(self, status: int, slug: str, title: str, detail: str | None = None, **extra: Any) -> None:
        super().__init__(detail or title)
        self.status = status
        self.slug = slug
        self.title = title
        self.detail = detail
        self.extra = extra


def not_found(kind: str, id_: str) -> ProblemError:
    return ProblemError(404, "not-found", f"{kind} not found", f"No {kind.lower()} with id {id_}.")


class Problems:
    def __init__(self, base: str, log: logging.Logger) -> None:
        self.base = base
        self.log = log

    def response(
        self, status: int, slug: str, title: str, detail: str | None, request: Request, **extra: Any
    ) -> JSONResponse:
        body: dict[str, Any] = {"type": self.base + slug, "title": title, "status": status}
        if detail:
            body["detail"] = detail
        body["instance"] = request.url.path
        body.update(extra)
        return JSONResponse(body, status_code=status, media_type=MEDIA_TYPE)

    async def send(
        self, send: Callable[[Any], Awaitable[None]], status: int, slug: str, title: str, detail: str
    ) -> None:
        """From an ASGI layer, outside FastAPI's handlers."""
        body = {"type": self.base + slug, "title": title, "status": status, "detail": detail}
        headers = [(b"content-type", MEDIA_TYPE.encode())]
        await send({"type": "http.response.start", "status": status, "headers": headers})
        await send({"type": "http.response.body", "body": json.dumps(body).encode()})

    def install(
        self, app: FastAPI, page: Callable[[Request, ProblemError], Response | None] | None = None
    ) -> None:
        """`page`: for an app with pages of its own, a page to show instead, or None for the usual."""

        @app.exception_handler(ProblemError)
        async def _problem(request: Request, exc: ProblemError) -> Response:
            shown = page(request, exc) if page else None
            return shown or self.response(exc.status, exc.slug, exc.title, exc.detail, request, **exc.extra)

        @app.exception_handler(RequestValidationError)
        async def _validation(request: Request, exc: RequestValidationError) -> JSONResponse:
            errors = [
                {"location": ".".join(str(part) for part in err["loc"]), "message": err["msg"]}
                for err in exc.errors()
            ]
            title, detail = "The request is not valid", "See `errors` for each problem."
            return self.response(422, "validation", title, detail, request, errors=errors)

        @app.exception_handler(StarletteHTTPException)
        async def _http(request: Request, exc: StarletteHTTPException) -> JSONResponse:
            titles = {404: "Not found", 405: "Method not allowed"}
            slug = "not-found" if exc.status_code == 404 else "http-error"
            detail = exc.detail if isinstance(exc.detail, str) else None
            return self.response(exc.status_code, slug, titles.get(exc.status_code, "Error"), detail, request)

        @app.exception_handler(Exception)
        async def _unexpected(request: Request, exc: Exception) -> JSONResponse:
            self.log.exception("Unhandled error on %s %s", request.method, request.url.path)
            return self.response(500, "internal", "Something went wrong", None, request)
