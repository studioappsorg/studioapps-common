var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e3) {
    throw err = [e3], e3;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// node_modules/preact/dist/preact.mjs
function g(n2) {
  n2 && n2.parentNode && n2.remove();
}
function k(n2, t3, r3) {
  var i4, f5, u4, o5 = {}, e3 = arguments.length;
  for (u4 in t3) "key" == u4 ? i4 = t3[u4] : "ref" == u4 && "function" != typeof n2 ? f5 = t3[u4] : o5[u4] = t3[u4];
  return e3 > 2 && (o5.children = e3 > 3 ? d.call(arguments, 2) : r3), m(n2, o5, i4, f5, null);
}
function m(r3, i4, f5, u4, o5) {
  var e3 = { type: r3, props: i4, key: f5, ref: u4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o5 || ++t, __i: -1, __u: 0 };
  return !o5 && n.vnode && n.vnode(e3), e3;
}
function $(n2) {
  return n2.children;
}
function x(n2, t3) {
  this.props = n2, this.context = t3, this.__g = 0;
}
function S(n2, t3) {
  if (null != t3) {
    for (var r3; t3 < n2.__k.length; t3++) if ((r3 = n2.__k[t3]) && r3.__e) return r3.__e;
    if ("function" != typeof n2.type || n2.props.__P) return null;
  }
  return n2.__ && S(n2.__, n2.__i + 1);
}
function C(t3) {
  (8 & t3.__g || (t3.__g |= 8, i.push(t3), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
}
function j() {
  try {
    for (var t3, r3, e3, l4, c4, a5, s4, p4 = 1; i.length; ) if (n.__k && n.__k(), i.length > p4 && i.sort(o), t3 = i.shift(), p4 = i.length, t3 && 8 & t3.__g && (c4 = t3.__P) && (l4 = (r3 = t3.__v).__e, a5 = [], s4 = [], (e3 = _({ constructor: h }, r3)).__v = r3.__v + 1, n.vnode && n.vnode(e3), N(c4, e3, r3, t3.__n, c4.namespaceURI, 32 & r3.__u ? [l4] : null, a5, l4 || S(r3), 32 & r3.__u, s4), e3.__v = r3.__v, e3.__.__k[e3.__i] = e3, B(a5, e3, s4), r3.__ = r3.__e = null, e3.__e != l4)) for (; (e3 = e3.__) && e3.__c && !e3.props.__P; ) e3.__e = null, e3.__k.some(function(n2) {
      return n2 && (e3.__e = n2.__e);
    });
  } finally {
    (u = i.length) && (f || queueMicrotask)(j);
  }
}
function L(n2, t3, r3, i4, f5, u4, o5, e3, l4, c4, a5) {
  var s4, h4, v4, d4, _4, g4, k4, b2 = i4.__k || y;
  for (w(t3) || (t3 = [t3]), l4 = H(r3, t3, b2, l4, g4 = t3.length), s4 = 0; s4 < g4; s4++) null != (v4 = r3.__k[s4]) && (h4 = ~v4.__i && b2[v4.__i] || p, v4.__i = s4, k4 = N(n2, v4, h4, f5, u4, o5, e3, l4, c4, a5), d4 = v4.__e, (h4.ref != v4.ref || 8 & h4.__u) && (h4.ref && E(h4.ref, null, v4, h4), v4.ref && a5.push(v4.ref, v4.__c || d4, v4)), _4 = _4 || d4, !(4 & v4.__u) || v4.__v && l4 && l4 == h4.__e && "function" == typeof v4.type ? "function" == typeof v4.type && void 0 !== k4 ? l4 = k4 : d4 && (l4 = d4.nextSibling) : l4 = I(v4, l4, n2, !h4.__v), h4.__ && (h4.__ = h4.__e = null), v4.__u &= -21);
  return r3.__e = _4, l4;
}
function H(n2, t3, r3, i4, f5) {
  var u4, o5, e3, l4, c4, a5, s4, p4, y4, v4 = r3.length, d4 = v4, _4 = 0, g4 = 0, k4 = n2.__k = Array(f5);
  for (u4 = 0; u4 < f5; u4++) null != (o5 = t3[u4]) && "boolean" != typeof o5 && "function" != typeof o5 ? ("object" != typeof o5 || o5.constructor === String ? o5 = k4[u4] = m(null, o5) : w(o5) ? o5 = k4[u4] = m($, { children: o5 }) : o5.constructor === h && o5.__b ? o5 = k4[u4] = m(o5.type, o5.props, o5.key, o5.ref, o5.__v) : k4[u4] = o5, l4 = u4 + _4, o5.__ = n2, o5.__b = n2.__b + 1, e3 = null, ~(c4 = o5.__i = A(o5, r3, l4, d4)) && (d4--, (e3 = r3[c4]) && (e3.__u |= 2)), e3 && e3.__v ? (o5.__u |= 16, c4 == l4 - 1 ? _4-- : c4 == l4 + 1 ? _4++ : c4 != l4 && (c4 > l4 ? _4-- : _4++, g4 = 1)) : (~c4 || (f5 > v4 ? _4-- : f5 < v4 && _4++), "function" != typeof o5.type && (o5.__u |= 4))) : k4[u4] = null;
  if (g4) {
    for (a5 = [], s4 = [], u4 = 0; u4 < f5; u4++) if ((o5 = k4[u4]) && 16 & o5.__u) {
      for (_4 = 0, p4 = a5.length; _4 < p4; ) a5[y4 = _4 + p4 >> 1] < o5.__i ? _4 = y4 + 1 : p4 = y4;
      a5[_4] = o5.__i, s4[u4] = _4 + 1;
    }
    for (_4 = a5.length; u4--; ) s4[u4] && (s4[u4] == _4 ? _4-- : k4[u4].__u |= 4);
  }
  if (d4) for (u4 = 0; u4 < v4; u4++) !(e3 = r3[u4]) || 2 & e3.__u || (e3.__e == i4 && (i4 = S(e3)), F(e3, e3));
  return i4;
}
function I(n2, t3, r3, i4) {
  var f5, u4, o5, e3, l4;
  if ("function" == typeof n2.type) {
    if (n2.props.__P) return t3;
    if (f5 = n2.__k) for (u4 = 0; u4 < f5.length; u4++) (o5 = f5[u4]) && (o5.__ = n2, t3 = I(o5, t3, r3, false));
    return t3;
  }
  for (t3 && !t3.parentNode && (t3 = S(n2)) && !t3.parentNode && (t3 = null), e3 = n2.__e, l4 = t3; l4 && 8 == l4.nodeType; ) l4 = l4.nextSibling;
  for (e3 != l4 && (!i4 && r3.moveBefore && e3.parentNode ? r3.moveBefore(e3, t3) : r3.insertBefore(e3, t3 || null)), t3 = e3; (t3 = t3 && t3.nextSibling) && 8 == t3.nodeType && !t3.data.startsWith("$s"); ) ;
  return t3;
}
function A(n2, t3, r3, i4) {
  var f5, u4 = n2.key, o5 = n2.type, e3 = t3[r3], l4 = e3 && !(2 & e3.__u);
  if (null === e3 && null == u4 || l4 && u4 == e3.key && o5 == e3.type) return r3;
  if (i4 > (l4 ? 1 : 0)) {
    for (f5 = r3 - 1; f5 >= 0; f5--) if ((e3 = t3[f5]) && !(2 & e3.__u) && u4 == e3.key && o5 == e3.type) return f5;
    for (f5 = r3 + 1; f5 < t3.length; f5++) if ((e3 = t3[f5]) && !(2 & e3.__u) && u4 == e3.key && o5 == e3.type) return f5;
  }
  return -1;
}
function O(n2, t3, r3) {
  null == r3 && (r3 = ""), "-" == t3[0] ? n2.setProperty(t3, r3) : n2[t3] = r3;
}
function P(n2, t3, r3, i4, f5) {
  var u4, o5;
  if ("style" == t3) if ("string" == typeof r3) n2.style.cssText = r3;
  else {
    if ("string" == typeof i4 && (n2.style.cssText = i4 = ""), i4) for (t3 in i4) r3 && t3 in r3 || O(n2.style, t3);
    if (r3) for (t3 in r3) i4 && r3[t3] === i4[t3] || O(n2.style, t3, r3[t3]);
  }
  else if ("o" == t3[0] && "n" == t3[1]) "function" != typeof r3 && (r3 = null), (n2.__e || (n2.__e = {}))[t3] = r3, r3 && "function" == typeof i4 || (o5 = a[t3] || (a[t3] = T(t3)), (n2.__a || (n2.__a = {}))[t3] = c, u4 = t3 != (t3 = t3.replace(l, "$1")), (t3 = t3.slice(2))[0] < "a" && (t3 = t3.toLowerCase()), r3 ? n2.addEventListener(t3, o5, u4) : n2.removeEventListener(t3, o5, u4));
  else {
    if ("http://www.w3.org/2000/svg" == f5) t3 = t3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != t3 && "height" != t3 && "href" != t3 && "list" != t3 && "form" != t3 && "tabIndex" != t3 && "download" != t3 && "rowSpan" != t3 && "colSpan" != t3 && "role" != t3 && "popover" != t3 && t3 in n2) try {
      return void (n2[t3] = null == r3 ? "" : r3);
    } catch (n3) {
    }
    if ("function" == typeof r3) return;
    null == r3 || false === r3 && "-" != t3[4] ? n2.removeAttribute(t3) : n2.setAttribute(t3, "popover" == t3 && 1 == r3 ? "" : r3);
  }
}
function T(t3) {
  return function(r3) {
    var i4 = this.__e;
    if (i4) {
      if (i4 = i4[t3], null == r3[e]) r3[e] = c++;
      else if (r3[e] < this.__a[t3]) return;
      return i4(n.event ? n.event(r3) : r3);
    }
  };
}
function N(t3, r3, i4, f5, u4, o5, e3, l4, c4, a5) {
  var s4, p4, v4, w3, d4, k4, b2, m4, M2, C4, j4, H3, I2, q2, A3, O4, P4, T3, N3 = r3.type;
  if (r3.constructor !== h) return null;
  128 & i4.__u && (c4 = 32 & i4.__u, s4 = i4.__c.__z) && (r3.__u |= c4, p4 = o5 = [], 8 == s4.nodeType ? l4 = V(s4, o5) : o5.push(s4), l4 = o5[0] || l4), (s4 = n.__b) && s4(r3);
  n: if ("function" == typeof N3) {
    v4 = e3.length;
    try {
      if (m4 = r3.props, M2 = (s4 = N3.prototype) && s4.render, C4 = (s4 = N3.contextType) && f5[s4.__c], j4 = s4 ? C4 ? C4.props.value : s4.__ : f5, (w3 = i4.__c) ? (r3.__c = w3, 2 & w3.__g && (w3.__g |= 1)) : (M2 ? r3.__c = w3 = new N3(m4, j4) : (r3.__c = w3 = new x(m4, j4), w3.constructor = N3, w3.render = G), C4 && C4.sub(w3), w3.state || (w3.state = {}), w3.__n = f5, w3.__g |= 8, w3.__h = [], w3.__k = []), M2 && (w3.__s || (w3.__s = w3.state), N3.getDerivedStateFromProps && (w3.__s == w3.state && (w3.__s = _({}, w3.__s)), _(w3.__s, N3.getDerivedStateFromProps(m4, w3.__s)))), d4 = w3.props, k4 = w3.state, w3.__v = r3, i4.__c) {
        if (m4 !== d4 && M2 && !N3.getDerivedStateFromProps && w3.componentWillReceiveProps && w3.componentWillReceiveProps(m4, j4), r3.__v == i4.__v && !(8 & w3.__g) || !(4 & w3.__g) && w3.shouldComponentUpdate && false === w3.shouldComponentUpdate(m4, w3.__s, j4)) {
          r3.__v != i4.__v && (w3.props = m4, w3.state = w3.__s, w3.__g &= -9), r3.__e = i4.__e, r3.__k = i4.__k, r3.__k.some(function(n2) {
            n2 && (n2.__ = r3);
          }), y.push.apply(w3.__h, w3.__k), w3.__k = [], w3.__h.length && e3.push(w3), l4 = S(i4);
          break n;
        }
        w3.componentWillUpdate && w3.componentWillUpdate(m4, w3.__s, j4), M2 && w3.componentDidUpdate && w3.__h.push(function() {
          w3.componentDidUpdate(d4, k4, b2);
        });
      } else M2 && !N3.getDerivedStateFromProps && w3.componentWillMount && w3.componentWillMount(), M2 && w3.componentDidMount && w3.__h.push(w3.componentDidMount);
      w3.context = j4, w3.props = m4, w3.__P = t3, w3.__g &= -5, H3 = n.__r, I2 = M2 ? 1 : 25;
      do {
        w3.__g &= -9, H3 && H3(r3), s4 = w3.render(w3.props, w3.state = w3.__s, w3.context);
      } while (8 & w3.__g && --I2);
      M2 && (y.push.apply(w3.__h, w3.__k), w3.__k = []), w3.state = w3.__s, w3.getChildContext && (f5 = _({}, f5, w3.getChildContext())), M2 && i4.__c && w3.getSnapshotBeforeUpdate && (b2 = w3.getSnapshotBeforeUpdate(d4, k4)), q2 = s4 && s4.type === $ && null == s4.key ? s4.props.children : s4, m4.__P && (s4 = l4, u4 = (t3 = m4.__P).namespaceURI, c4 = o5 = null, i4.props && i4.props.__P != t3 && (i4.__k.some(function(n2) {
        n2 && F(n2, n2);
      }), i4.__k = null), l4 = i4.__k && S(i4, 0)), l4 = L(t3, q2, r3, i4, f5, u4, o5, e3, l4, c4, a5), m4.__P && (r3.__e = null, l4 = s4), r3.__u &= -161, p4 && p4.some(g), w3.__h.length && e3.push(w3), 1 & w3.__g && (w3.__g &= -4);
    } catch (t4) {
      if (e3.length = v4, r3.__v = null, c4 || o5) if (t4 && t4.then) {
        if (r3.__u |= 128 | c4, o5) {
          for (~(P4 = o5.indexOf(l4 || void 0)) || (P4 = o5.length); (T3 = o5[P4 - 1]) && 8 == T3.nodeType; ) P4--;
          for (; P4 < o5.length; P4++) if (T3 = o5[P4]) if (o5[P4] = null, A3) {
            if (T3 == O4) break;
          } else {
            if (8 != T3.nodeType) break;
            T3.data.startsWith("$s") && (O4 = V(A3 = T3));
          }
        }
        if (!A3) {
          for (; l4 && 8 == l4.nodeType && l4.nextSibling; ) l4 = l4.nextSibling;
          A3 = l4;
        }
        (s4 = V(A3 = r3.__c.__z || (r3.__c.__z = A3))) ? (r3.__e = A3, l4 = s4) : r3.__e = l4, l4 = l4 && l4.nextSibling;
      } else o5 && o5.some(g);
      else r3.__e = i4.__e;
      r3.__k || (r3.__k = i4.__k || []), r3.__k.some(function(n2) {
        n2 && (n2.__ = r3);
      }), t4 && t4.then || z(r3), (s4 = i4.__c) && s4.__v != r3 && ((r3.__c = s4).__v = r3), n.__e(t4, r3, i4);
    }
  } else l4 = r3.__e = D(i4.__e, r3, i4, f5, u4, o5, e3, c4, a5, t3);
  return (s4 = n.diffed) && s4(r3), l4;
}
function V(n2, t3) {
  if (n2 && 8 == n2.nodeType && n2.data.startsWith("$s")) for (var r3 = 1; n2 = n2.nextSibling; ) {
    if (8 == n2.nodeType) {
      if (n2.data.startsWith("$s")) r3++;
      else if (n2.data.startsWith("/$s") && !--r3) return n2;
    }
    t3 && t3.push(n2);
  }
}
function z(n2) {
  n2 && (n2.__c && (n2.__c.__g |= 4), n2.__k && n2.__k.some(z));
}
function B(t3, r3, i4) {
  for (var f5 = 0; f5 < i4.length; ) E(i4[f5++], i4[f5++], i4[f5++]);
  n.__c && n.__c(r3, t3), t3.some(function(r4) {
    try {
      t3 = r4.__h, r4.__h = [], t3.some(function(n2) {
        n2.call(r4);
      });
    } catch (t4) {
      n.__e(t4, r4.__v);
    }
  });
}
function D(t3, r3, i4, f5, u4, o5, e3, l4, c4, a5) {
  var s4, h4, y4, w3, _4, k4, b2, m4, M2 = i4.props || p, $3 = r3.props, x4 = r3.type;
  if ("svg" == x4 ? u4 = "http://www.w3.org/2000/svg" : "math" == x4 ? u4 = "http://www.w3.org/1998/Math/MathML" : u4 || (u4 = "http://www.w3.org/1999/xhtml"), o5) {
    for (s4 = 0; s4 < o5.length; s4++) if ((_4 = o5[s4]) && (x4 ? _4.localName == x4 : 3 == _4.nodeType)) {
      t3 = _4, o5[s4] = null;
      break;
    }
  }
  if (!t3) {
    if (m4 = a5.ownerDocument || document, !x4) return m4.createTextNode($3);
    t3 = m4.createElementNS(u4, x4, $3.is ? $3 : a5), l4 && (n.__m && n.__m(r3, o5), l4 = false), o5 = null;
  }
  if (x4) {
    if (a5 = "template" == x4 && t3.content || t3, o5 = "textarea" == x4 && null != $3.defaultValue ? null : o5 && d.call(a5.childNodes), !l4 && o5) for (M2 = {}, s4 = 0; s4 < t3.attributes.length; s4++) M2[(_4 = t3.attributes[s4]).name] = _4.value;
    for (s4 in M2) _4 = M2[s4], "dangerouslySetInnerHTML" == s4 ? y4 = _4 : "children" == s4 || s4 in $3 || "value" == s4 && "defaultValue" in $3 || "checked" == s4 && "defaultChecked" in $3 || P(t3, s4, null, _4, u4);
    for (s4 in $3) _4 = $3[s4], "children" == s4 ? w3 = _4 : "dangerouslySetInnerHTML" == s4 ? h4 = _4 : "value" == s4 ? k4 = _4 : "checked" == s4 ? b2 = _4 : l4 && "function" != typeof _4 || M2[s4] === _4 || P(t3, s4, _4, M2[s4], u4);
    h4 ? (l4 || y4 && (h4.__html == y4.__html || h4.__html == t3.innerHTML) || (t3.innerHTML = h4.__html), r3.__k = []) : (y4 && (t3.textContent = ""), ("foreignObject" == x4 || "http://www.w3.org/1998/Math/MathML" == u4 && v.test(x4)) && (u4 = "http://www.w3.org/1999/xhtml"), L(a5, w3, r3, i4, f5, u4, o5, e3, o5 ? o5[0] : i4.__k && S(i4, 0), l4, c4), o5 && o5.some(g)), l4 && "textarea" != x4 || (s4 = "value", "progress" == x4 && null == k4 ? t3.removeAttribute(s4) : null == k4 || k4 === t3[s4] && ("progress" != x4 || k4) || P(t3, s4, k4, M2[s4], u4), s4 = "checked", null != b2 && b2 != t3[s4] && P(t3, s4, b2, M2[s4], u4));
  } else M2 === $3 || l4 && t3.data == $3 || (t3.data = $3);
  return t3;
}
function E(t3, r3, i4, f5) {
  try {
    "function" == typeof t3 ? r3 ? r3.__x = t3(r3) || 1 : f5 && (f5 = f5.__c || f5.__e) && (r3 = f5.__x) && (f5.__x = null, "function" == typeof r3 ? r3() : t3(null)) : t3.current = r3;
  } catch (t4) {
    n.__e(t4, i4);
  }
}
function F(t3, r3, i4) {
  var f5, u4, o5, e3;
  if (n.unmount && n.unmount(t3), !(f5 = t3.ref) || f5.current && f5.current != t3.__e || E(f5, null, r3, t3), f5 = t3.__c) {
    if (f5.componentWillUnmount) try {
      f5.componentWillUnmount();
    } catch (t4) {
      n.__e(t4, r3);
    }
    f5.__P = f5.__n = null;
  }
  if (f5 = t3.__k) for (e3 = 0; e3 < f5.length; e3++) f5[e3] && F(f5[e3], r3, "function" != typeof t3.type || i4 && !t3.props.__P);
  i4 || ((f5 = t3.__c) && (f5 = f5.__z) && (u4 = V(f5, o5 = [])) && (f5 == t3.__e && o5.some(g), g(u4), g(f5)), g(t3.__e)), t3.__e = t3.__c = t3.__ = null;
}
function G(n2, t3, r3) {
  return this.constructor(n2, r3);
}
var n, t, r, i, f, u, o, e, l, c, a, s, h, p, y, v, w, d, _;
var init_preact = __esm({
  "node_modules/preact/dist/preact.mjs"() {
    h = /* @__PURE__ */ Symbol.for("pv");
    p = {};
    y = [];
    v = /^m(i|n|o|s|text|space)$/;
    w = Array.isArray;
    d = y.slice;
    _ = Object.assign;
    n = { __e: function(n2, t3, r3, i4) {
      for (var f5, o5, e3; t3 = t3.__; ) if ((f5 = t3.__c) && (t3 = f5.__v) && !(1 & f5.__g)) {
        f5.__g |= 4;
        try {
          if ((e3 = (o5 = f5.constructor) && o5.getDerivedStateFromError) && f5.setState(o5.getDerivedStateFromError(n2)), f5.componentDidCatch && (f5.componentDidCatch(n2, i4 || {}), e3 = 1), e3 && 8 & f5.__g) return void (f5.__g |= 2);
        } catch (t4) {
          n2 = t4;
        }
      }
      throw u = 0, n2;
    } }, t = 0, r = function(n2) {
      return null != n2 && n2.constructor === h;
    }, x.prototype.setState = function(n2, t3) {
      var r3 = this.__s;
      r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), "function" == typeof n2 && (n2 = n2(_({}, r3), this.props)), n2 && (_(r3, n2), this.__v && (t3 && this.__k.push(t3), C(this)));
    }, x.prototype.forceUpdate = function(n2) {
      this.__v && (this.__g |= 4, n2 && this.__h.push(n2), C(this));
    }, x.prototype.render = $, i = [], u = 0, o = function(n2, t3) {
      return n2.__v.__b - t3.__v.__b;
    }, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;
  }
});

// src/config.ts
function configureUi(options) {
  Object.assign(config, options);
  config.basePath = config.basePath.replace(/\/+$/, "");
}
var config;
var init_config = __esm({
  "src/config.ts"() {
    "use strict";
    config = { navigate: null, prefsPrefix: "studio_pref_", basePath: "" };
  }
});

// node_modules/preact/hooks/dist/hooks.mjs
function m3(n2) {
  var u4 = t2++;
  e2.__h && e2.__h(r2, u4, i3 || n2), i3 = 0;
  var o5 = r2.__H || (r2.__H = { __: [], __h: [] });
  return o5.__[u4] || (o5.__[u4] = {});
}
function s3(n2) {
  return i3 = 1, p3(D3, n2);
}
function p3(n2, t3, u4) {
  var i4, f5 = m3(2);
  return f5.t = n2, f5.__c || (f5.__ = [u4 ? u4(t3) : D3(void 0, t3), function(n3) {
    var t4 = (f5.__N || f5.__)[0], r3 = f5.t(t4, n3);
    o3(t4, r3) || (f5.__N = [r3, f5.__[1]], f5.__c.setState({}));
  }], f5.__c = r2, r2.__f || (r2.__f = true, r2.shouldComponentUpdate = (i4 = r2.shouldComponentUpdate, function(n3, t4, r3) {
    var u5 = this.__H;
    if (!u5) return true;
    var f6 = false, c4 = this.props != n3;
    if (u5.__.some(function(n4) {
      n4.__N && (f6 = true, o3(n4.__[0], n4.__N[0]) || (c4 = true));
    }), i4) {
      var e3 = i4.call(this, n3, t4, r3);
      return f6 ? e3 || c4 : e3;
    }
    return !f6 || c4;
  }))), f5.__;
}
function y3(n2, t3) {
  var u4 = m3(3);
  !e2.__s && C3(u4.__H, t3) && (u4.__P = true, u4.__ = n2, u4.u = t3, r2.__H.__h.push(u4));
}
function d3(n2, t3) {
  var u4 = m3(4);
  !e2.__s && C3(u4.__H, t3) && (u4.__P = false, u4.__ = n2, u4.u = t3, r2.__h.push(u4));
}
function _3(n2) {
  return i3 = 5, A2(function() {
    return { current: n2 };
  }, []);
}
function A2(n2, t3) {
  var r3 = m3(7);
  return C3(r3.__H, t3) && (r3.__ = n2(), r3.__H = t3), r3.__;
}
function F3(n2, t3) {
  return i3 = 8, A2(function() {
    return n2;
  }, t3);
}
function j3() {
  for (var n2 = m3(11), t3 = r2.__v; !n2.__; ) {
    var u4 = t3.__c || t3, o5 = u4.__m || !t3.__ && (u4.__m = ["P0", 0]);
    o5 && (n2.__ = o5[0] + "-" + o5[1]++), t3 = t3.__;
  }
  return n2.__;
}
function x3(n2) {
  for (var t3, r3 = [], u4 = function() {
    try {
      z3(t3);
    } catch (u5) {
      n2 ? e2.__e(u5, { __: (t3 = t3.__P) && t3.__v }) : (t3.__c = function() {
        throw u5;
      }, r3.push(t3));
    }
  }; t3 = c3.shift(); ) u4();
  c3 = r3;
}
function O3() {
  var n2;
  do {
    for (x3(1); n2 = f3.shift(); ) {
      var t3 = n2.__H;
      if (n2.__P && t3) try {
        t3.__h.some(z3), t3.__h.some(B3), t3.__h = [];
      } catch (r3) {
        t3.__h = [], e2.__e(r3, n2.__v);
      }
    }
  } while (c3.length);
}
function g3(n2) {
  var t3 = function() {
    clearTimeout(r3), P3 && cancelAnimationFrame(u4), setTimeout(n2);
  }, r3 = setTimeout(t3, 35), u4 = P3 && requestAnimationFrame(t3);
}
function k3(n2) {
  1 != n2 && u3 == e2.requestAnimationFrame || ((u3 = e2.requestAnimationFrame) || g3)(O3);
}
function z3(n2) {
  var t3 = n2.__c;
  "function" == typeof t3 && (n2.__c = void 0, t3());
}
function B3(n2) {
  n2.__c = n2.__();
}
function C3(n2, t3) {
  return !n2 || n2.length != t3.length || t3.some(function(t4, r3) {
    return !o3(t4, n2[r3]);
  });
}
function D3(n2, t3) {
  return "function" == typeof t3 ? t3(n2) : t3;
}
var t2, r2, u3, o3, i3, f3, c3, e2, a3, v3, l3, h3, P3;
var init_hooks = __esm({
  "node_modules/preact/hooks/dist/hooks.mjs"() {
    init_preact();
    o3 = Object.is;
    i3 = 0;
    f3 = [];
    c3 = [];
    e2 = n;
    a3 = e2.__r;
    v3 = e2.diffed;
    l3 = e2.__c;
    h3 = e2.unmount;
    e2.__k = x3, e2.__r = function(n2) {
      a3 && a3(n2);
      var u4 = n2.__c, o5 = u4.__H;
      o5 && (r2 == u4 ? u4.__h = [] : (o5.__h.some(z3), o5.__h.some(B3)), o5.__h = [], o5.__.some(function(n3) {
        n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
      })), r2 = u4, t2 = 0;
    }, e2.diffed = function(n2) {
      v3 && v3(n2);
      var t3 = n2.__c;
      t3 && t3.__H && (t3.__H.__h.length && k3(f3.push(t3)), t3.__H.__.some(function(n3) {
        n3.u && (n3.__H = n3.u);
      })), r2 = null;
    }, e2.__c = function(n2, t3) {
      t3.some(function(n3) {
        try {
          n3.__h.some(z3), n3.__h = n3.__h.filter(function(n4) {
            return !n4.__ || B3(n4);
          });
        } catch (t4) {
          n3.__h = [function() {
            throw t4;
          }];
        }
      }), l3 && l3(n2, t3);
    }, e2.unmount = function(n2) {
      h3 && h3(n2);
      var t3, r3, u4 = n2.__c;
      u4 && u4.__H && (u4.__H.__.some(function(u5) {
        try {
          if (u5.__P && u5.__c) {
            if (void 0 === r3) {
              for (r3 = n2.__; r3 && (!r3.__c || !r3.__c.__P); ) r3 = r3.__;
              r3 = r3 && r3.__c;
            }
            u5.__P = r3, k3(c3.push(u5));
          } else z3(u5);
        } catch (n3) {
          t3 = n3;
        }
      }), u4.__H = void 0, t3 && e2.__e(t3, u4.__v));
    };
    P3 = "function" == typeof requestAnimationFrame;
  }
});

// src/prefs.ts
function prefsChannel() {
  if (channel === void 0) {
    channel = typeof BroadcastChannel === "function" ? new BroadcastChannel(`${config.prefsPrefix}prefs`) : null;
  }
  return channel;
}
function readCookie(key) {
  if (typeof document === "undefined") return null;
  const name = config.prefsPrefix + key + "=";
  for (const part of document.cookie.split(";")) {
    const item = part.trim();
    if (item.startsWith(name)) {
      try {
        return decodeURIComponent(item.slice(name.length));
      } catch {
        return null;
      }
    }
  }
  return null;
}
function writeCookie(key, raw) {
  if (typeof document === "undefined") return;
  try {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    const path = config.basePath || "/";
    document.cookie = `${config.prefsPrefix}${key}=${encodeURIComponent(raw)}; Path=${path}; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`;
  } catch {
  }
}
function readRaw(key) {
  return memory.get(key) ?? readCookie(key);
}
function getPref(key, fallback, valid) {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  try {
    const value = JSON.parse(raw);
    return valid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}
function hasPref(key) {
  return readRaw(key) !== null;
}
function setPref(key, value) {
  const raw = JSON.stringify(value);
  memory.set(key, raw);
  writeCookie(key, raw);
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(CHANGED, { detail: key }));
  prefsChannel()?.postMessage(key);
}
function usePref(key, fallback, valid) {
  const [value, setValue] = s3(() => getPref(key, fallback, valid));
  y3(() => {
    const reload = () => setValue(getPref(key, fallback, valid));
    const sameTab = (e3) => e3.detail === key && reload();
    const otherTab = (e3) => {
      if (e3.data !== key) return;
      memory.delete(key);
      reload();
    };
    window.addEventListener(CHANGED, sameTab);
    prefsChannel()?.addEventListener("message", otherTab);
    return () => {
      window.removeEventListener(CHANGED, sameTab);
      prefsChannel()?.removeEventListener("message", otherTab);
    };
  }, [key]);
  return [value, (next) => {
    setValue(next);
    setPref(key, next);
  }];
}
var MAX_AGE, CHANGED, channel, memory, oneOf, isBoolean, isString;
var init_prefs = __esm({
  "src/prefs.ts"() {
    "use strict";
    init_hooks();
    init_config();
    MAX_AGE = 60 * 60 * 24 * 365;
    CHANGED = "studioapps:pref-changed";
    memory = /* @__PURE__ */ new Map();
    oneOf = (...options) => (value) => typeof value === "string" && options.includes(value);
    isBoolean = (value) => typeof value === "boolean";
    isString = (value) => typeof value === "string";
  }
});

// src/theme.ts
function saved() {
  if (typeof document === "undefined") return null;
  const match = /(?:^|;\s*)studio_theme=([^;]*)/.exec(document.cookie);
  const value = match ? decodeURIComponent(match[1]) : null;
  return value === "light" || value === "dark" ? value : null;
}
function currentTheme() {
  return saved() ?? system();
}
function startTheme() {
  document.documentElement.dataset.theme = currentTheme();
  query().addEventListener("change", () => {
    if (!saved()) document.documentElement.dataset.theme = system();
  });
}
function useTheme() {
  const [theme, setTheme] = s3(currentTheme);
  const choose = (next) => {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    document.documentElement.dataset.theme = next;
    setTheme(next);
  };
  return [theme, choose];
}
var COOKIE, query, system, themeBootScript;
var init_theme = __esm({
  "src/theme.ts"() {
    "use strict";
    init_hooks();
    COOKIE = "studio_theme";
    query = () => matchMedia("(prefers-color-scheme: dark)");
    system = () => typeof matchMedia === "function" && query().matches ? "dark" : "light";
    themeBootScript = "try{var m=/(?:^|;\\s*)studio_theme=([^;]*)/.exec(document.cookie),t=m&&decodeURIComponent(m[1]);if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}";
  }
});

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
function a4(t3, e3, n2, u4, a5, i4) {
  e3 || (e3 = {});
  var c4, l4, p4 = e3;
  if ("ref" in p4 && "function" != typeof t3) for (l4 in p4 = {}, e3) "ref" == l4 ? c4 = e3[l4] : p4[l4] = e3[l4];
  var s4 = { type: t3, props: p4, key: n2, ref: c4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f4, __v: --o4, __i: -1, __u: 0 };
  return (a5 || i4) && (s4.__source = a5, s4.__self = i4), n.vnode && n.vnode(s4), s4;
}
var f4, o4;
var init_jsxRuntime = __esm({
  "node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs"() {
    init_preact();
    init_preact();
    f4 = /* @__PURE__ */ Symbol.for("pv");
    o4 = 0;
  }
});

// src/link.tsx
function isPlainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
function Link({ href, children, onNavigate, ...rest }) {
  const onClick = (event) => {
    onNavigate?.();
    if (!config.navigate || !isPlainClick(event)) return;
    event.preventDefault();
    config.navigate(href);
  };
  return /* @__PURE__ */ a4("a", { href, onClick, ...rest, children });
}
var init_link = __esm({
  "src/link.tsx"() {
    "use strict";
    init_config();
    init_jsxRuntime();
  }
});

// src/toolbar.tsx
function inSection(path, href, also = []) {
  return [href, ...also].some((h4) => h4 === "/" ? path === "/" : path === h4 || path.startsWith(`${h4}/`));
}
function Brand({ name, accent, href }) {
  const mark = /* @__PURE__ */ a4($, { children: [
    name,
    accent && /* @__PURE__ */ a4("span", { class: "brand__accent", children: accent })
  ] });
  return href ? /* @__PURE__ */ a4(Link, { href, class: "brand brand--link", "aria-label": `${name}${accent ?? ""}: home`, children: mark }) : /* @__PURE__ */ a4("div", { class: "brand", children: mark });
}
function Count({ n: n2 }) {
  if (!n2) return null;
  return /* @__PURE__ */ a4("span", { class: "app-bar__count", "aria-label": `${n2} waiting`, children: n2 > 99 ? "99+" : n2 });
}
function DisabledItem({ label, reason, class: extra = "" }) {
  return /* @__PURE__ */ a4("span", { class: `app-bar__link is-disabled ${extra}`, "aria-disabled": "true", tabIndex: 0, title: reason, children: [
    label,
    /* @__PURE__ */ a4("span", { class: "tip", role: "tooltip", children: reason })
  ] });
}
function ItemLink({ item, path, menu }) {
  if (item.disabled) {
    return menu ? /* @__PURE__ */ a4("span", { class: "app-menu__item is-disabled", "aria-disabled": "true", role: "menuitem", title: item.disabled, children: [
      /* @__PURE__ */ a4("span", { class: "app-menu__label", children: item.label }),
      /* @__PURE__ */ a4("span", { class: "app-menu__hint", children: item.disabled })
    ] }) : /* @__PURE__ */ a4(DisabledItem, { label: item.label, reason: item.disabled });
  }
  const current = inSection(path, item.href, item.also);
  if (menu) {
    return /* @__PURE__ */ a4(Link, { href: item.href, role: "menuitem", class: `app-menu__item${current ? " is-active" : ""}`, "aria-current": current ? "page" : void 0, children: [
      /* @__PURE__ */ a4("span", { class: "app-menu__label", children: [
        item.label,
        /* @__PURE__ */ a4(Count, { n: item.count })
      ] }),
      item.hint && /* @__PURE__ */ a4("span", { class: "app-menu__hint", children: item.hint })
    ] });
  }
  return /* @__PURE__ */ a4(Link, { href: item.href, class: `app-bar__link${current ? " is-active" : ""}`, "aria-current": current ? "page" : void 0, children: [
    item.label,
    /* @__PURE__ */ a4(Count, { n: item.count })
  ] });
}
function Menu({ label, active = false, align = "left", path, children, buttonClass = "" }) {
  const [open, setOpen] = s3(false);
  const box = _3(null);
  const hovered = _3(false);
  y3(() => setOpen(false), [path]);
  y3(() => {
    if (!open) return;
    const away = (e3) => {
      if (box.current && !box.current.contains(e3.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  return /* @__PURE__ */ a4(
    "div",
    {
      class: `app-menu app-menu--${align}${open ? " is-open" : ""}`,
      ref: box,
      onMouseEnter: () => {
        hovered.current = !open;
        setOpen(true);
      },
      onMouseLeave: () => {
        hovered.current = false;
        setOpen(false);
      },
      onKeyDown: (e3) => {
        if (e3.key === "Escape") setOpen(false);
      },
      children: [
        /* @__PURE__ */ a4(
          "button",
          {
            type: "button",
            class: `app-bar__link app-bar__button app-menu__button${active ? " is-active" : ""} ${buttonClass}`,
            "aria-haspopup": "menu",
            "aria-expanded": open,
            onClick: () => {
              if (hovered.current) hovered.current = false;
              else setOpen(!open);
            },
            children: [
              label,
              " ",
              /* @__PURE__ */ a4("span", { class: "app-menu__caret", "aria-hidden": "true", children: "\u25BE" })
            ]
          }
        ),
        open && /* @__PURE__ */ a4("div", { class: "app-menu__list", role: "menu", onClick: () => setOpen(false), children })
      ]
    }
  );
}
function MenuAction({ label, hint, onClick }) {
  return /* @__PURE__ */ a4("button", { type: "button", role: "menuitem", class: "app-menu__item app-menu__action", onClick, children: [
    /* @__PURE__ */ a4("span", { class: "app-menu__label", children: label }),
    hint && /* @__PURE__ */ a4("span", { class: "app-menu__hint", children: hint })
  ] });
}
function MenuLink({ href, label, hint }) {
  return /* @__PURE__ */ a4(Link, { href, role: "menuitem", class: "app-menu__item", children: [
    /* @__PURE__ */ a4("span", { class: "app-menu__label", children: label }),
    hint && /* @__PURE__ */ a4("span", { class: "app-menu__hint", children: hint })
  ] });
}
function Toolbar({ brand, items, path, end, label = "Main" }) {
  return /* @__PURE__ */ a4("header", { class: "app-bar", children: [
    brand,
    /* @__PURE__ */ a4("nav", { "aria-label": label, class: "app-bar__nav", children: items.map(
      (item) => "menu" in item ? /* @__PURE__ */ a4(
        Menu,
        {
          label: item.label,
          path,
          active: item.menu.some((m4) => !m4.disabled && inSection(path, m4.href, m4.also)),
          children: item.menu.map((m4) => /* @__PURE__ */ a4(ItemLink, { item: m4, path, menu: true }, m4.href))
        },
        item.label
      ) : /* @__PURE__ */ a4(ItemLink, { item, path }, item.href)
    ) }),
    end && /* @__PURE__ */ a4("div", { class: "app-bar__end", children: end })
  ] });
}
var init_toolbar = __esm({
  "src/toolbar.tsx"() {
    "use strict";
    init_hooks();
    init_link();
    init_jsxRuntime();
  }
});

// src/fit.ts
var fit_exports = {};
__export(fit_exports, {
  DESIGN: () => DESIGN,
  PHONE: () => PHONE,
  TEXT_SIZES: () => TEXT_SIZES,
  ZOOM_MAX: () => ZOOM_MAX,
  ZOOM_MIN: () => ZOOM_MIN,
  refit: () => refit,
  screenScale: () => screenScale,
  setTextSize: () => setTextSize,
  startFit: () => startFit,
  textSize: () => textSize,
  toCss: () => toCss,
  useTextSize: () => useTextSize,
  useZoom: () => useZoom,
  zoom: () => zoom,
  zoomFor: () => zoomFor
});
function textSize() {
  if (typeof document === "undefined") return 0;
  const m4 = /(?:^|;\s*)studio_text_size=(\d+)/.exec(document.cookie);
  const v4 = m4 ? Number(m4[1]) : 0;
  return isSize(v4) ? v4 : 0;
}
function zoomFor(size, width, height) {
  if (size) return size / 100;
  if (width <= PHONE) return 1;
  const fit = Math.min(width / DESIGN.width, height / DESIGN.height);
  return Math.round(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, fit)) * 20) / 20;
}
function zoom() {
  if (typeof document === "undefined" || !document.body) return 1;
  return parseFloat(document.body.style.zoom) || 1;
}
function screenScale() {
  if (typeof document === "undefined" || !document.body) return 1;
  const body = document.body;
  const css = body.offsetWidth;
  if (!css) return zoom();
  return body.getBoundingClientRect().width / css || 1;
}
function apply() {
  const body = document.body;
  if (!body) return;
  const z4 = printing || !when() ? 1 : zoomFor(textSize(), innerWidth, innerHeight);
  body.style.zoom = z4 === 1 ? "" : String(z4);
  const root = document.documentElement.style;
  root.setProperty("--zoom", String(z4));
  if (z4 === 1) {
    root.removeProperty("--ui-vh");
    root.removeProperty("--ui-vw");
  } else {
    root.setProperty("--ui-vh", `${innerHeight / z4 / 100}px`);
    root.setProperty("--ui-vw", `${document.documentElement.clientWidth / z4 / 100}px`);
  }
  dispatchEvent(new CustomEvent(CHANGED2, { detail: z4 }));
}
function startFit(options = {}) {
  if (typeof window === "undefined" || started) return;
  started = true;
  if (options.when) when = options.when;
  if (document.body) apply();
  else addEventListener("DOMContentLoaded", apply, { once: true });
  addEventListener("resize", apply);
  const print = (on) => () => {
    printing = on;
    apply();
  };
  addEventListener("beforeprint", print(true));
  addEventListener("afterprint", print(false));
  matchMedia("print").addEventListener?.("change", (e3) => {
    printing = e3.matches;
    apply();
  });
  if (typeof BroadcastChannel === "function") {
    channel2 = new BroadcastChannel(COOKIE2);
    channel2.addEventListener("message", apply);
  }
}
function refit() {
  if (typeof document !== "undefined") apply();
}
function setTextSize(size) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = size ? `${COOKIE2}=${size}; Path=/; Max-Age=31536000; SameSite=Lax${secure}` : `${COOKIE2}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
  apply();
  (channel2 ?? (typeof BroadcastChannel === "function" ? new BroadcastChannel(COOKIE2) : null))?.postMessage(size);
}
function useTextSize() {
  const [size, setSize] = s3(textSize);
  y3(() => {
    const follow = () => setSize(textSize());
    addEventListener(CHANGED2, follow);
    return () => removeEventListener(CHANGED2, follow);
  }, []);
  return [size, (next) => {
    setTextSize(next);
    setSize(next);
  }];
}
function useZoom() {
  const [z4, setZ] = s3(zoom);
  y3(() => {
    const follow = () => setZ(zoom());
    addEventListener(CHANGED2, follow);
    return () => removeEventListener(CHANGED2, follow);
  }, []);
  return z4;
}
var TEXT_SIZES, DESIGN, ZOOM_MIN, ZOOM_MAX, PHONE, COOKIE2, CHANGED2, isSize, toCss, printing, started, when, channel2;
var init_fit = __esm({
  "src/fit.ts"() {
    "use strict";
    init_hooks();
    TEXT_SIZES = [
      [0, "Fit to screen"],
      [90, "Smaller (90%)"],
      [100, "Normal"],
      [115, "Larger (115%)"],
      [130, "Largest (130%)"]
    ];
    DESIGN = { width: 1400, height: 900 };
    ZOOM_MIN = 0.8;
    ZOOM_MAX = 1.4;
    PHONE = 760;
    COOKIE2 = "studio_text_size";
    CHANGED2 = "studiozoom";
    isSize = (v4) => v4 === 0 || v4 === 90 || v4 === 100 || v4 === 115 || v4 === 130;
    toCss = (windowPx) => windowPx / screenScale();
    printing = false;
    started = false;
    when = () => true;
    channel2 = null;
  }
});

// src/splitter.tsx
function clampWidth(side, value, other, total) {
  const [min, max] = PANEL_LIMITS[side];
  const room = total - other - CONTENT_MIN - 12;
  return Math.round(Math.max(min, Math.min(max, room, value)));
}
function usePanelWidths(container) {
  const [widths, setWidths] = s3(() => getPref(KEY, PANEL_DEFAULTS, isWidths));
  const total = () => container.current?.clientWidth ?? window.innerWidth;
  const resize = (side, value) => setWidths((current) => {
    const other = side === "left" ? current.right : current.left;
    const next = { ...current, [side]: clampWidth(side, value, other, total()) };
    setPref(KEY, next);
    return next;
  });
  y3(() => {
    const fit = () => setWidths((current) => {
      const left = clampWidth("left", current.left, current.right, total());
      return { left, right: clampWidth("right", current.right, left, total()) };
    });
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return { widths, resize };
}
function Splitter({ side, width, onResize, label }) {
  const drag = _3(null);
  const [active, setActive] = s3(false);
  const [readout, setReadout] = s3({ y: 0, visible: false });
  const hide = _3(null);
  const flash = (y4) => {
    if (hide.current) clearTimeout(hide.current);
    setReadout((r3) => ({ y: y4 ?? r3.y, visible: true }));
    hide.current = setTimeout(() => setReadout((r3) => ({ ...r3, visible: false })), 900);
  };
  const yIn = (e3) => toCss(e3.clientY - e3.currentTarget.getBoundingClientRect().top);
  const [min, max] = PANEL_LIMITS[side];
  const direction = side === "left" ? 1 : -1;
  const end = () => {
    if (!drag.current) return;
    drag.current = null;
    setActive(false);
    document.body.classList.remove("is-resizing");
    flash();
  };
  return /* @__PURE__ */ a4(
    "div",
    {
      class: `splitter${active ? " is-active" : ""}`,
      role: "separator",
      "aria-orientation": "vertical",
      "aria-label": label,
      "aria-valuenow": width,
      "aria-valuemin": min,
      "aria-valuemax": max,
      tabIndex: 0,
      title: "Drag to resize. Double-click to reset.",
      onPointerDown: (e3) => {
        if (e3.button !== 0) return;
        e3.preventDefault();
        e3.currentTarget.setPointerCapture(e3.pointerId);
        drag.current = { x: e3.clientX, width };
        setActive(true);
        if (hide.current) clearTimeout(hide.current);
        setReadout({ y: yIn(e3), visible: true });
        document.body.classList.add("is-resizing");
      },
      onPointerMove: (e3) => {
        if (!drag.current) return;
        onResize(drag.current.width + direction * toCss(e3.clientX - drag.current.x));
        setReadout({ y: yIn(e3), visible: true });
      },
      onPointerUp: end,
      onPointerCancel: end,
      onLostPointerCapture: end,
      onDblClick: (e3) => {
        onResize(PANEL_DEFAULTS[side]);
        flash(yIn(e3));
      },
      onKeyDown: (e3) => {
        const step = e3.shiftKey ? 64 : 16;
        const keys = {
          ArrowLeft: width - direction * step,
          ArrowRight: width + direction * step,
          Home: min,
          End: max
        };
        const next = keys[e3.key];
        if (next === void 0) return;
        e3.preventDefault();
        onResize(next);
        const middle = e3.currentTarget.offsetHeight / 2;
        flash(readout.visible ? void 0 : middle);
      },
      children: readout.visible && /* @__PURE__ */ a4("span", { class: `splitter__readout splitter__readout--${side}`, style: { top: `${readout.y}px` }, "aria-hidden": "true", children: [
        width,
        " px",
        width <= min ? " \xB7 min" : width >= max ? " \xB7 max" : ""
      ] })
    }
  );
}
var PANEL_DEFAULTS, PANEL_LIMITS, CONTENT_MIN, KEY, isWidths;
var init_splitter = __esm({
  "src/splitter.tsx"() {
    "use strict";
    init_fit();
    init_hooks();
    init_prefs();
    init_jsxRuntime();
    PANEL_DEFAULTS = { left: 290, right: 320 };
    PANEL_LIMITS = { left: [220, 520], right: [240, 560] };
    CONTENT_MIN = 760;
    KEY = "side-panels";
    isWidths = (value) => typeof value === "object" && value !== null && typeof value.left === "number" && typeof value.right === "number";
  }
});

// src/panels.tsx
function update(next) {
  const changed = Object.keys(next).some((k4) => state[k4] !== next[k4]);
  if (!changed) return;
  state = { ...state, ...next };
  listeners.forEach((l4) => l4());
}
function usePanelState() {
  const [, force] = s3(0);
  y3(() => {
    const l4 = () => force((n2) => n2 + 1);
    listeners.add(l4);
    return () => {
      listeners.delete(l4);
    };
  }, []);
  return state;
}
function openDrawer(side) {
  update({ drawer: side });
}
function useWide() {
  const [wide, setWide] = s3(() => typeof matchMedia === "function" && matchMedia(WIDE_QUERY).matches);
  y3(() => {
    const query2 = matchMedia(WIDE_QUERY);
    const changed = () => setWide(query2.matches);
    query2.addEventListener("change", changed);
    return () => query2.removeEventListener("change", changed);
  }, []);
  return wide;
}
function useBarHeight() {
  y3(() => {
    const bar = document.querySelector(".app-bar");
    if (!bar) return;
    const set = () => document.documentElement.style.setProperty("--bar-height", `${bar.offsetHeight}px`);
    set();
    if (typeof ResizeObserver !== "function") return;
    const watch = new ResizeObserver(set);
    watch.observe(bar);
    return () => watch.disconnect();
  }, []);
}
function SidePanel({ side, title, open, onToggle, children, drawer = false }) {
  const word = title.toLowerCase();
  const arrow = side === "left" ? open ? "\u2039" : "\u203A" : open ? "\u203A" : "\u2039";
  return /* @__PURE__ */ a4("aside", { class: `side-panel side-panel--${side}${open ? "" : " is-closed"}${drawer ? " side-panel--drawer" : ""}`, "aria-label": title, children: [
    /* @__PURE__ */ a4("div", { class: "side-panel__head", children: [
      open && /* @__PURE__ */ a4("h2", { class: "side-panel__title", children: title }),
      /* @__PURE__ */ a4(
        "button",
        {
          type: "button",
          class: "side-panel__toggle",
          "aria-expanded": open,
          title: drawer ? `Close ${word}` : open ? `Hide ${word}` : `Show ${word}`,
          "aria-label": drawer ? `Close ${word}` : open ? `Hide ${word}` : `Show ${word}`,
          onClick: onToggle,
          children: drawer ? "\xD7" : arrow
        }
      )
    ] }),
    open && /* @__PURE__ */ a4("div", { class: "side-panel__body", children })
  ] });
}
function Drawer({ side, content }) {
  const box = _3(null);
  y3(() => {
    const opener = document.activeElement;
    box.current?.querySelector(".side-panel__toggle")?.focus();
    const escape = (e3) => e3.key === "Escape" && openDrawer(null);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      opener?.focus?.();
    };
  }, []);
  return /* @__PURE__ */ a4("div", { class: `drawer drawer--${side}`, ref: box, children: [
    /* @__PURE__ */ a4("div", { class: "drawer__backdrop", onClick: () => openDrawer(null) }),
    /* @__PURE__ */ a4(SidePanel, { side, title: content.title, open: true, drawer: true, onToggle: () => openDrawer(null), children: content.body })
  ] });
}
function Workspace({ left, right, rail, children }) {
  if (rail) right = void 0;
  const wide = useWide();
  const box = _3(null);
  const { widths, resize } = usePanelWidths(box);
  const [leftOpen, setLeftOpen] = usePref("panel_left", true, isBoolean);
  const [rightOpen, setRightOpen] = usePref("panel_right", true, isBoolean);
  const panels = usePanelState();
  useBarHeight();
  y3(() => {
    update({ leftCount: left.count ?? 0, leftTitle: left.title, rightTitle: right?.title ?? "" });
  }, [left.count, left.title, right?.title]);
  y3(() => {
    if (wide) update({ drawer: null });
  }, [wide]);
  y3(() => () => update({ drawer: null, leftTitle: "", rightTitle: "" }), []);
  if (!wide) {
    const drawer = panels.drawer === "left" ? left : panels.drawer === "right" ? right : void 0;
    return /* @__PURE__ */ a4("div", { class: `workspace workspace--narrow${rail ? " workspace--rail" : ""}`, ref: box, children: [
      children,
      rail,
      drawer && panels.drawer && /* @__PURE__ */ a4(Drawer, { side: panels.drawer, content: drawer })
    ] });
  }
  const leftWidth = leftOpen ? `${widths.left}px` : "40px";
  const rightWidth = right ? rightOpen ? `${widths.right}px` : "40px" : "0px";
  return /* @__PURE__ */ a4("div", { class: `workspace${right ? "" : " workspace--no-right"}${rail ? " workspace--rail" : ""}`, ref: box, style: `--left: ${leftWidth}; --right: ${rightWidth}`, children: [
    /* @__PURE__ */ a4(SidePanel, { side: "left", title: left.title, open: leftOpen, onToggle: () => setLeftOpen(!leftOpen), children: left.body }),
    leftOpen ? /* @__PURE__ */ a4(Splitter, { side: "left", width: widths.left, onResize: (w3) => resize("left", w3), label: `Resize ${left.title.toLowerCase()}` }) : /* @__PURE__ */ a4("span", { class: "splitter-gap" }),
    children,
    right && (rightOpen ? /* @__PURE__ */ a4(Splitter, { side: "right", width: widths.right, onResize: (w3) => resize("right", w3), label: `Resize ${right.title.toLowerCase()}` }) : /* @__PURE__ */ a4("span", { class: "splitter-gap" })),
    right && /* @__PURE__ */ a4(SidePanel, { side: "right", title: right.title, open: rightOpen, onToggle: () => setRightOpen(!rightOpen), children: right.body }),
    rail
  ] });
}
function PanelButtons() {
  const panels = usePanelState();
  if (!panels.leftTitle) return null;
  return /* @__PURE__ */ a4("span", { class: "panel-buttons", children: [
    /* @__PURE__ */ a4(
      "button",
      {
        type: "button",
        class: "app-bar__link app-bar__button",
        "aria-expanded": panels.drawer === "left",
        onClick: () => openDrawer(panels.drawer === "left" ? null : "left"),
        children: [
          panels.leftTitle,
          panels.leftCount > 0 && /* @__PURE__ */ a4("span", { class: "app-bar__count", "aria-label": `${panels.leftCount} items`, children: panels.leftCount })
        ]
      }
    ),
    panels.rightTitle && /* @__PURE__ */ a4(
      "button",
      {
        type: "button",
        class: "app-bar__link app-bar__button",
        "aria-expanded": panels.drawer === "right",
        onClick: () => openDrawer(panels.drawer === "right" ? null : "right"),
        children: panels.rightTitle
      }
    )
  ] });
}
var WIDE_QUERY, state, listeners;
var init_panels = __esm({
  "src/panels.tsx"() {
    "use strict";
    init_hooks();
    init_prefs();
    init_splitter();
    init_jsxRuntime();
    WIDE_QUERY = "(min-width: 1400px)";
    state = { drawer: null, leftCount: 0, leftTitle: "", rightTitle: "" };
    listeners = /* @__PURE__ */ new Set();
  }
});

// src/primitives.tsx
function PageHeader({ title, intro, actions }) {
  return /* @__PURE__ */ a4("header", { class: "page-header", children: [
    /* @__PURE__ */ a4("div", { children: [
      /* @__PURE__ */ a4("h1", { children: title }),
      intro && /* @__PURE__ */ a4("p", { class: "muted", children: intro })
    ] }),
    actions && /* @__PURE__ */ a4("div", { class: "page-header__actions", children: actions })
  ] });
}
function EmptyState({ title, children, action }) {
  return /* @__PURE__ */ a4("div", { class: "empty", children: [
    /* @__PURE__ */ a4("h2", { children: title }),
    children,
    action && /* @__PURE__ */ a4("div", { class: "empty__action", children: action })
  ] });
}
function Notice({ tone = "info", children, action }) {
  return /* @__PURE__ */ a4("div", { class: `notice notice--${tone}`, role: tone === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ a4("div", { class: "notice__text", children }),
    action && /* @__PURE__ */ a4("div", { class: "notice__action", children: action })
  ] });
}
function Card({ title, children, class: extra = "" }) {
  return /* @__PURE__ */ a4("section", { class: `card ${extra}`, children: [
    title && /* @__PURE__ */ a4("h2", { class: "card__title", children: title }),
    children
  ] });
}
function Badge({ tone = "muted", children }) {
  return /* @__PURE__ */ a4("span", { class: `badge badge--${tone}`, children });
}
function StatusDot({ status, label }) {
  return /* @__PURE__ */ a4("span", { class: `status status--${status}`, children: [
    /* @__PURE__ */ a4("span", { class: "status__dot", "aria-hidden": "true" }),
    label
  ] });
}
function Field({ label, hint, error, value, onValue, id, type = "text", ...input }) {
  const fieldId = id ?? idFor(label);
  return /* @__PURE__ */ a4("label", { class: "field", for: fieldId, children: [
    /* @__PURE__ */ a4("span", { children: label }),
    /* @__PURE__ */ a4(
      "input",
      {
        id: fieldId,
        type,
        value,
        "aria-invalid": error ? true : void 0,
        "aria-describedby": error ? `${fieldId}-error` : void 0,
        onInput: (e3) => onValue(e3.currentTarget.value),
        ...input
      }
    ),
    error && /* @__PURE__ */ a4("small", { class: "field__error", id: `${fieldId}-error`, children: error }),
    hint && /* @__PURE__ */ a4("small", { class: "muted", children: hint })
  ] });
}
function TextArea({ label, hint, value, onValue, id, rows = 3, required, placeholder, disabled }) {
  const fieldId = id ?? idFor(label);
  return /* @__PURE__ */ a4("label", { class: "field", for: fieldId, children: [
    /* @__PURE__ */ a4("span", { children: label }),
    /* @__PURE__ */ a4(
      "textarea",
      {
        id: fieldId,
        rows,
        value,
        required,
        placeholder,
        disabled,
        onInput: (e3) => onValue(e3.currentTarget.value)
      }
    ),
    hint && /* @__PURE__ */ a4("small", { class: "muted", children: hint })
  ] });
}
function Select({ label, hint, value, onValue, id, options, disabled }) {
  const fieldId = id ?? idFor(label);
  return /* @__PURE__ */ a4("label", { class: "field", for: fieldId, children: [
    /* @__PURE__ */ a4("span", { children: label }),
    /* @__PURE__ */ a4("select", { id: fieldId, value, disabled, onChange: (e3) => onValue(e3.currentTarget.value), children: options.map(([v4, l4]) => /* @__PURE__ */ a4("option", { value: v4, children: l4 }, v4)) }),
    hint && /* @__PURE__ */ a4("small", { class: "muted", children: hint })
  ] });
}
function Checkbox({ label, checked, onChecked, hint, disabled }) {
  return /* @__PURE__ */ a4("label", { class: "check", children: [
    /* @__PURE__ */ a4("input", { type: "checkbox", checked, disabled, onChange: (e3) => onChecked(e3.currentTarget.checked) }),
    /* @__PURE__ */ a4("span", { children: [
      label,
      hint && /* @__PURE__ */ a4("small", { class: "muted", children: hint })
    ] })
  ] });
}
function Button({ variant = "plain", busy, children, disabled, type = "button", title, onClick }) {
  return /* @__PURE__ */ a4("button", { type, class: `btn btn--${variant}`, disabled: disabled || busy, "aria-busy": busy, title, onClick, children: busy ? "Working\u2026" : children });
}
function CopyText({ text }) {
  const [copied, setCopied] = s3(false);
  return /* @__PURE__ */ a4("span", { class: "copy", children: [
    /* @__PURE__ */ a4("code", { children: text }),
    /* @__PURE__ */ a4("button", { type: "button", class: "copy__button", onClick: () => {
      void navigator.clipboard?.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      });
    }, children: copied ? "Copied" : "Copy" })
  ] });
}
function useDebounced(value, delay = 300) {
  const [settled, setSettled] = s3(value);
  y3(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return settled;
}
function formatDate(iso) {
  return iso ? dateFormat.format(new Date(iso)) : "\u2014";
}
function count(n2, singular, plural = `${singular}s`) {
  return `${n2.toLocaleString()} ${n2 === 1 ? singular : plural}`;
}
var idFor, dateFormat;
var init_primitives = __esm({
  "src/primitives.tsx"() {
    "use strict";
    init_hooks();
    init_jsxRuntime();
    idFor = (label) => `field-${label.toLowerCase().replace(/\W+/g, "-")}`;
    dateFormat = new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" });
  }
});

// src/gates.tsx
function settingsReason(owner) {
  return owner ? `Only owners can change settings. Ask ${owner}.` : "Only owners can change settings. Ask your account owner.";
}
function settingsItem(href, allowed, owner, label = "Settings") {
  return allowed ? { href, label } : { href, label, disabled: settingsReason(owner) };
}
function SettingsGate({ allowed, owner, children }) {
  if (allowed) return /* @__PURE__ */ a4($, { children });
  return /* @__PURE__ */ a4("div", { class: "gate", role: "status", children: [
    /* @__PURE__ */ a4("span", { class: "gate__icon", "aria-hidden": "true", children: "\u{1F512}" }),
    /* @__PURE__ */ a4("div", { children: [
      /* @__PURE__ */ a4("h2", { children: "Settings" }),
      /* @__PURE__ */ a4("p", { class: "muted", children: settingsReason(owner) })
    ] })
  ] });
}
function DisabledSettings({ owner, label = "Settings" }) {
  return /* @__PURE__ */ a4(DisabledItem, { label, reason: settingsReason(owner) });
}
function LockedField({ lock, children }) {
  if (!lock) return /* @__PURE__ */ a4($, { children });
  return /* @__PURE__ */ a4("fieldset", { class: `locked locked--${lock === "owner" ? "owner" : "hub"}`, disabled: true, children: [
    children,
    lock === "owner" ? /* @__PURE__ */ a4("p", { class: "locked__why", children: [
      /* @__PURE__ */ a4("span", { "aria-hidden": "true", children: "\u{1F512}" }),
      " Only owners can change this"
    ] }) : /* @__PURE__ */ a4("p", { class: "locked__why", children: [
      /* @__PURE__ */ a4("span", { class: "locked__hub", "aria-hidden": "true", children: "\u25C6" }),
      " Set in StudioHub.",
      " ",
      /* @__PURE__ */ a4(Link, { href: lock.hub, children: "Change in StudioHub" })
    ] })
  ] });
}
var init_gates = __esm({
  "src/gates.tsx"() {
    "use strict";
    init_toolbar();
    init_link();
    init_jsxRuntime();
  }
});

// src/confirm.tsx
function ConfirmDangerous({ title, children, confirmText, action, busy = false, error, onConfirm, onCancel }) {
  const [typed, setTyped] = s3("");
  const box = _3(null);
  y3(() => {
    const dialog = box.current;
    if (dialog && typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
    return () => dialog?.close?.();
  }, []);
  const matches = typed.trim().toLowerCase() === confirmText.trim().toLowerCase();
  return /* @__PURE__ */ a4("dialog", { class: "confirm", ref: box, "aria-labelledby": "confirm-title", onCancel: (e3) => {
    e3.preventDefault();
    onCancel();
  }, children: /* @__PURE__ */ a4("form", { method: "dialog", class: "confirm__body", onSubmit: (e3) => {
    e3.preventDefault();
    if (matches) onConfirm();
  }, children: [
    /* @__PURE__ */ a4("h2", { id: "confirm-title", children: title }),
    /* @__PURE__ */ a4("div", { class: "confirm__what", children }),
    /* @__PURE__ */ a4("label", { class: "field", for: "confirm-typed", children: [
      /* @__PURE__ */ a4("span", { children: [
        "Type ",
        /* @__PURE__ */ a4("strong", { children: confirmText }),
        " to confirm"
      ] }),
      /* @__PURE__ */ a4("input", { id: "confirm-typed", value: typed, autoComplete: "off", onInput: (e3) => setTyped(e3.currentTarget.value) })
    ] }),
    error && /* @__PURE__ */ a4("p", { class: "field__error", role: "alert", children: error }),
    /* @__PURE__ */ a4("div", { class: "actions", children: [
      /* @__PURE__ */ a4(Button, { type: "submit", variant: "danger", disabled: !matches, busy, children: action }),
      /* @__PURE__ */ a4(Button, { onClick: onCancel, children: "Cancel" })
    ] })
  ] }) });
}
var init_confirm = __esm({
  "src/confirm.tsx"() {
    "use strict";
    init_hooks();
    init_primitives();
    init_jsxRuntime();
  }
});

// src/tabs.tsx
function tabAt(hrefs, address) {
  const path = address.split("?")[0];
  return hrefs.find((h4) => h4 === address) ?? hrefs.find((h4) => h4 === path) ?? hrefs[0];
}
function Tabs({ label, tabs, address }) {
  const here = tabAt(tabs.map(([href]) => href), address);
  const opened = _3(/* @__PURE__ */ new Set());
  opened.current.add(here);
  const box = _3(null);
  y3(() => {
    const own = () => box.current?.querySelectorAll("label[for]").forEach((l4) => l4.querySelector("input, select, textarea") && l4.removeAttribute("for"));
    const watch = new MutationObserver(own);
    own();
    watch.observe(box.current, { childList: true, subtree: true });
    return () => watch.disconnect();
  }, []);
  return /* @__PURE__ */ a4("div", { class: "ui-tabpage", ref: box, children: [
    /* @__PURE__ */ a4("nav", { class: "ui-tabs", "aria-label": label, children: tabs.map(([href, name]) => /* @__PURE__ */ a4(
      "a",
      {
        href: config.basePath + href,
        class: `ui-tab${href === here ? " is-active" : ""}`,
        "aria-current": href === here ? "page" : void 0,
        onClick: (event) => {
          if (!config.navigate || !isPlainClick(event)) return;
          event.preventDefault();
          config.navigate(href);
        },
        children: name
      },
      href
    )) }),
    tabs.map(([href, , render]) => opened.current.has(href) && /* @__PURE__ */ a4("div", { class: "ui-tabpage__page", hidden: href !== here, children: render() }, href))
  ] });
}
var init_tabs = __esm({
  "src/tabs.tsx"() {
    "use strict";
    init_hooks();
    init_config();
    init_link();
    init_jsxRuntime();
  }
});

// src/rail.tsx
function ToolRail({ items, label = "Tools" }) {
  return /* @__PURE__ */ a4("nav", { class: "ui-rail", "aria-label": label, children: items.map((item) => /* @__PURE__ */ a4(
    "a",
    {
      href: config.basePath + item.href,
      class: `ui-rail__item${item.active ? " is-active" : ""}`,
      "aria-current": item.active ? "page" : void 0,
      onClick: (e3) => {
        if (!config.navigate || !isPlainClick(e3)) return;
        e3.preventDefault();
        config.navigate(item.href);
      },
      children: [
        /* @__PURE__ */ a4("span", { class: "ui-rail__icon", "aria-hidden": "true", children: item.icon }),
        /* @__PURE__ */ a4("span", { class: "ui-rail__label", children: item.label }),
        item.count ? /* @__PURE__ */ a4("span", { class: "ui-rail__count", "aria-label": `${item.count} new`, children: item.count > 99 ? "99+" : item.count }) : null
      ]
    },
    item.href
  )) });
}
var init_rail = __esm({
  "src/rail.tsx"() {
    "use strict";
    init_config();
    init_link();
    init_jsxRuntime();
  }
});

// src/modal.tsx
function Modal({ title, intro, onClose, children }) {
  const box = _3(null);
  const id = j3();
  y3(() => {
    const dialog = box.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);
  return /* @__PURE__ */ a4(
    "dialog",
    {
      class: "ui-modal",
      ref: box,
      "aria-labelledby": id,
      onCancel: (e3) => {
        if (e3.target !== box.current) return;
        e3.preventDefault();
        onClose();
      },
      children: [
        /* @__PURE__ */ a4("header", { class: "ui-modal__head", children: [
          /* @__PURE__ */ a4("div", { children: [
            /* @__PURE__ */ a4("h2", { id, children: title }),
            intro && /* @__PURE__ */ a4("p", { class: "ui-modal__intro", children: intro })
          ] }),
          /* @__PURE__ */ a4("button", { type: "button", class: "ui-modal__close", "aria-label": "Close", onClick: onClose, children: "\xD7" })
        ] }),
        children
      ]
    }
  );
}
function Steps({ label, steps, at, onStep, reached = steps.length - 1 }) {
  return /* @__PURE__ */ a4("nav", { class: "ui-steps", "aria-label": label, children: steps.map((name, n2) => /* @__PURE__ */ a4(
    "button",
    {
      type: "button",
      class: `ui-step${n2 === at ? " is-active" : ""}`,
      "aria-current": n2 === at ? "step" : void 0,
      disabled: n2 > reached,
      onClick: () => onStep(n2),
      children: [
        /* @__PURE__ */ a4("span", { class: "ui-step__number", "aria-hidden": "true", children: n2 + 1 }),
        " ",
        name
      ]
    },
    n2
  )) });
}
var init_modal = __esm({
  "src/modal.tsx"() {
    "use strict";
    init_hooks();
    init_jsxRuntime();
  }
});

// src/paging.tsx
function useFit(row, head, count2 = 0, shown = 0) {
  const box = _3(null);
  const [size, setSize] = s3(0);
  const scale = useZoom();
  d3(() => {
    const at = box.current;
    if (at.closest("dialog")) return fitInBox(at, row, count2, shown, setSize);
    const pane = at.closest(".ui-tabpage__page, .content");
    const measure = () => {
      if (!at.offsetParent) return;
      if (innerWidth <= 760) return setSize(10);
      const top = toCss(at.getBoundingClientRect().top) + pane.scrollTop;
      const room = toCss(pane.getBoundingClientRect().bottom) - top - head - 70;
      setSize(Math.max(3, Math.floor(room / row)));
    };
    const watch = new ResizeObserver(measure);
    watch.observe(pane);
    if (at.previousElementSibling) watch.observe(at.previousElementSibling);
    measure();
    return () => watch.disconnect();
  }, [row, head, count2, shown, scale]);
  d3(() => {
    const at = box.current;
    if (at.closest("dialog")) return;
    const pane = at.closest(".ui-tabpage__page, .content");
    const over = pane.scrollHeight - pane.clientHeight;
    if (size <= 3 || over < 2 || innerWidth <= 760 || !at.offsetParent || at.querySelector("details[open], [data-opened]")) return;
    setSize(Math.max(3, size - Math.ceil(over / (at.offsetHeight / size))));
  });
  return [box, size];
}
function fitInBox(at, row, count2, showing, setSize) {
  const dialog = at.closest("dialog");
  const pane = at.closest(".ui-modal__body") ?? dialog;
  const measure = () => {
    if (!at.offsetParent) return;
    if (innerWidth <= 760) return setSize(() => 10);
    const pager = at.querySelector(":scope > .ui-pager");
    const pagerHeight = pager ? pager.offsetHeight + 12 : 0;
    const each = showing ? Math.max(20, (at.offsetHeight - pagerHeight) / showing) : row;
    const tallest = parseFloat(getComputedStyle(dialog).maxHeight) || toCss(innerHeight) * 0.92;
    const top = toCss(pane.getBoundingClientRect().top);
    let bottom = top;
    for (const child of Array.from(pane.children)) bottom = Math.max(bottom, lowest(child));
    const used = bottom - top + pane.scrollTop + parseFloat(getComputedStyle(pane).paddingBottom) - pagerHeight;
    const spare = tallest - dialog.offsetHeight + (pane.clientHeight - used);
    const all = showing + Math.floor(spare / each);
    let next = count2 <= all ? Math.max(count2, 3) : Math.max(3, showing + Math.floor((spare - PAGE_BUTTONS) / each));
    const over = pane.scrollHeight - pane.clientHeight;
    if (over > 1) next = Math.max(3, Math.min(next, showing - Math.ceil(over / each)));
    setSize((now) => now === next ? now : next);
  };
  const watch = new ResizeObserver(measure);
  const follow = () => {
    watch.disconnect();
    watch.observe(dialog);
    for (const child of Array.from(pane.children)) watch.observe(child);
  };
  const added = new MutationObserver(follow);
  added.observe(pane, { childList: true });
  addEventListener("resize", measure);
  follow();
  measure();
  return () => {
    watch.disconnect();
    added.disconnect();
    removeEventListener("resize", measure);
  };
}
function lowest(el) {
  let bottom = toCss(el.getBoundingClientRect().bottom);
  for (let at = el; at; ) {
    bottom = Math.max(bottom, toCss(at.getBoundingClientRect().bottom) + (parseFloat(getComputedStyle(at).marginBottom) || 0));
    const shown = Array.from(at.children).filter((kid) => kid.offsetParent !== null);
    at = shown[shown.length - 1] ?? null;
  }
  return bottom;
}
function Pager({ page, pages, total, onPage }) {
  if (pages < 2) return null;
  return /* @__PURE__ */ a4("nav", { class: "ui-pager", "aria-label": "Pages", children: [
    /* @__PURE__ */ a4("button", { type: "button", class: "btn", disabled: page === 0, onClick: () => onPage(page - 1), children: "\u2039 Back" }),
    /* @__PURE__ */ a4("label", { children: [
      "Page",
      " ",
      /* @__PURE__ */ a4("select", { value: page, onChange: (e3) => onPage(Number(e3.currentTarget.value)), children: Array.from({ length: pages }, (_4, n2) => /* @__PURE__ */ a4("option", { value: n2, children: n2 + 1 }, n2)) }),
      " ",
      "of ",
      pages
    ] }),
    /* @__PURE__ */ a4("button", { type: "button", class: "btn", disabled: page >= pages - 1, onClick: () => onPage(page + 1), children: "Next \u203A" }),
    /* @__PURE__ */ a4("span", { class: "ui-pager__total", children: [
      total,
      " in all"
    ] })
  ] });
}
function Pages({ items, row, head = 38, children }) {
  const [page, setPage] = s3(0);
  const [showing, setShowing] = s3(0);
  const [box, size] = useFit(row, head, items.length, showing);
  const pages = Math.max(1, Math.ceil(items.length / (size || 1)));
  const here = Math.min(page, pages - 1);
  const shown = size > 0 ? Math.min(size, items.length - here * size) : 0;
  d3(() => setShowing(shown), [shown]);
  return /* @__PURE__ */ a4("div", { ref: box, children: [
    size > 0 && children(items.slice(here * size, (here + 1) * size)),
    size > 0 && /* @__PURE__ */ a4(Pager, { page: here, pages, total: items.length, onPage: setPage })
  ] });
}
function ServerPages({ of, load, row, head = 38, again = 0, empty, problem = () => "Couldn't load this. Try again.", children }) {
  const [got, setGot] = s3(null);
  const [box, size] = useFit(row, head, got?.total ?? 0, got?.data.length ?? 0);
  const [at, setAt] = s3({ of, page: 0 });
  const page = at.of === of ? at.page : 0;
  const setPage = F3((next) => setAt({ of, page: next }), [of]);
  const [error, setError] = s3(null);
  y3(() => {
    if (!size) return;
    let current = true;
    load(size, page * size).then((r3) => {
      if (!current) return;
      setError(null);
      const last = Math.max(0, Math.ceil(r3.total / size) - 1);
      if (page > last) setPage(last);
      else setGot(r3);
    }).catch((e3) => current && setError(problem(e3)));
    return () => {
      current = false;
    };
  }, [of, page, size, again]);
  return /* @__PURE__ */ a4("div", { ref: box, children: [
    error && /* @__PURE__ */ a4(Notice, { tone: "error", children: error }),
    !got ? !error && /* @__PURE__ */ a4("p", { class: "muted", children: "Loading\u2026" }) : got.total === 0 ? empty : children(got.data.slice(0, size)),
    got && /* @__PURE__ */ a4(Pager, { page, pages: Math.max(1, Math.ceil(got.total / (size || 1))), total: got.total, onPage: setPage })
  ] });
}
var PAGE_BUTTONS;
var init_paging = __esm({
  "src/paging.tsx"() {
    "use strict";
    init_hooks();
    init_primitives();
    init_fit();
    init_jsxRuntime();
    PAGE_BUTTONS = 52;
  }
});

// src/icons.tsx
function AppIcon({ slug, name, icon, size = "normal" }) {
  const drawn = ICONS[slug];
  return /* @__PURE__ */ a4("span", { class: `ui-icon ui-icon--${size}`, "aria-hidden": "true", children: drawn ? /* @__PURE__ */ a4("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.7", "stroke-linecap": "round", "stroke-linejoin": "round", children: drawn }) : icon ? /* @__PURE__ */ a4("img", { src: icon, alt: "" }) : name.charAt(0).toUpperCase() });
}
function Tip({ words, children }) {
  return /* @__PURE__ */ a4("span", { class: "ui-tip", tabIndex: 0, role: "img", "aria-label": words, "data-tip": words, children });
}
var ICONS;
var init_icons = __esm({
  "src/icons.tsx"() {
    "use strict";
    init_jsxRuntime();
    ICONS = {
      // Campaign: a megaphone
      mail: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("path", { d: "M4 10v4a1 1 0 0 0 1 1h3l9 4.5v-15L8 9H5a1 1 0 0 0-1 1Z" }),
        /* @__PURE__ */ a4("path", { d: "M8 15l1.2 5h2.6l-1-3.7" }),
        /* @__PURE__ */ a4("path", { d: "M20 10v4" })
      ] }),
      // Ledger: a book of accounts
      ledger: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("path", { d: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 6 3Z" }),
        /* @__PURE__ */ a4("path", { d: "M8.5 3v18" }),
        /* @__PURE__ */ a4("path", { d: "M11.5 8H16M11.5 12H16M11.5 16h2.5" })
      ] }),
      // Forms: a clipboard with ticks
      forms: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("rect", { x: "5", y: "4.5", width: "14", height: "17", rx: "1.5" }),
        /* @__PURE__ */ a4("path", { d: "M9 3h6v3H9z" }),
        /* @__PURE__ */ a4("path", { d: "m8 11 1.2 1.2L11.5 10M8 16.5l1.2 1.2 2.3-2.2M14 11.5h2.5M14 17h2.5" })
      ] }),
      // Timekeeper: a calendar with a clock
      timekeeper: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("path", { d: "M20 10V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h5.5" }),
        /* @__PURE__ */ a4("path", { d: "M4 9.5h16M8 3v3.5M16 3v3.5" }),
        /* @__PURE__ */ a4("circle", { cx: "16.5", cy: "16.5", r: "4.5" }),
        /* @__PURE__ */ a4("path", { d: "M16.5 14.3v2.4l1.6 1" })
      ] }),
      // Pages: a web page
      pages: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("rect", { x: "3.5", y: "4.5", width: "17", height: "15", rx: "1.5" }),
        /* @__PURE__ */ a4("path", { d: "M3.5 8.5h17M6 6.5h.01M8.3 6.5h.01" }),
        /* @__PURE__ */ a4("path", { d: "M6.5 11.5h5v5h-5zM14 12h3.5M14 16h3.5" })
      ] }),
      // Contact: a person's card
      contact: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("rect", { x: "3.5", y: "5", width: "17", height: "14", rx: "1.5" }),
        /* @__PURE__ */ a4("circle", { cx: "9", cy: "10.5", r: "2" }),
        /* @__PURE__ */ a4("path", { d: "M5.8 16c.4-1.8 1.6-2.7 3.2-2.7s2.8.9 3.2 2.7M15 10h3M15 14h3" })
      ] }),
      // Members: a mortarboard
      members: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("path", { d: "m12 5 9.5 4.5L12 14 2.5 9.5Z" }),
        /* @__PURE__ */ a4("path", { d: "M6.5 11.5v4.2c1.5 1.5 3.4 2.3 5.5 2.3s4-.8 5.5-2.3v-4.2M21.5 9.5v5.5" })
      ] }),
      // Groups: people together
      groups: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("circle", { cx: "9", cy: "8.5", r: "3" }),
        /* @__PURE__ */ a4("path", { d: "M3.5 18.5c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5" }),
        /* @__PURE__ */ a4("path", { d: "M15.5 5.8a3 3 0 0 1 0 5.4M17 14c2 .6 3.2 2.2 3.5 4.5" })
      ] }),
      // StudioHub: its apps
      hub: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("rect", { x: "4", y: "4", width: "6.5", height: "6.5", rx: "1.5" }),
        /* @__PURE__ */ a4("rect", { x: "13.5", y: "4", width: "6.5", height: "6.5", rx: "1.5" }),
        /* @__PURE__ */ a4("rect", { x: "4", y: "13.5", width: "6.5", height: "6.5", rx: "1.5" }),
        /* @__PURE__ */ a4("rect", { x: "13.5", y: "13.5", width: "6.5", height: "6.5", rx: "1.5" })
      ] }),
      // A wait: an hourglass
      wait: /* @__PURE__ */ a4("path", { d: "M6.5 3.5h11M6.5 20.5h11M8 3.5v3.2c0 2.3 4 3.8 4 5.3s-4 3-4 5.3v3.2M16 3.5v3.2c0 2.3-4 3.8-4 5.3s4 3 4 5.3v3.2" })
    };
  }
});

// src/passkeys.ts
function passkeysSupported() {
  return typeof window !== "undefined" && "PublicKeyCredential" in window && Boolean(navigator.credentials);
}
function toBytes(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4);
  const raw = atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let i4 = 0; i4 < raw.length; i4++) bytes[i4] = raw.charCodeAt(i4);
  return bytes.buffer;
}
function toText(value) {
  if (!value) return void 0;
  let raw = "";
  new Uint8Array(value).forEach((b2) => raw += String.fromCharCode(b2));
  return btoa(raw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function withBytes(options, user) {
  const out = { ...options, challenge: toBytes(options.challenge) };
  if (user && options.user) out.user = { ...options.user, id: toBytes(options.user.id) };
  for (const key of ["excludeCredentials", "allowCredentials"]) {
    if (Array.isArray(options[key]))
      out[key] = options[key].map((c4) => ({ ...c4, id: toBytes(c4.id) }));
  }
  return out;
}
function answer(credential) {
  const own = credential;
  if (typeof own.toJSON === "function") return own.toJSON();
  const r3 = credential.response;
  return {
    id: credential.id,
    rawId: toText(credential.rawId),
    type: credential.type,
    clientExtensionResults: credential.getClientExtensionResults(),
    authenticatorAttachment: credential.authenticatorAttachment ?? void 0,
    response: {
      clientDataJSON: toText(r3.clientDataJSON),
      attestationObject: toText(r3.attestationObject),
      authenticatorData: toText(r3.authenticatorData),
      signature: toText(r3.signature),
      userHandle: toText(r3.userHandle),
      transports: typeof r3.getTransports === "function" ? r3.getTransports() : void 0
    }
  };
}
async function createPasskey(optionsJson) {
  const options = typeof optionsJson === "string" ? JSON.parse(optionsJson) : optionsJson;
  const made = await navigator.credentials.create({ publicKey: withBytes(options, true) });
  if (!made) throw new Error("No passkey was made");
  return answer(made);
}
async function usePasskey(optionsJson) {
  const options = typeof optionsJson === "string" ? JSON.parse(optionsJson) : optionsJson;
  const got = await navigator.credentials.get({ publicKey: withBytes(options, false) });
  if (!got) throw new Error("No passkey was chosen");
  return answer(got);
}
var init_passkeys = __esm({
  "src/passkeys.ts"() {
    "use strict";
  }
});

// src/index.ts
var src_exports = {};
__export(src_exports, {
  AppIcon: () => AppIcon,
  Badge: () => Badge,
  Brand: () => Brand,
  Button: () => Button,
  CONTENT_MIN: () => CONTENT_MIN,
  Card: () => Card,
  Checkbox: () => Checkbox,
  ConfirmDangerous: () => ConfirmDangerous,
  CopyText: () => CopyText,
  DESIGN: () => DESIGN,
  DisabledItem: () => DisabledItem,
  DisabledSettings: () => DisabledSettings,
  EmptyState: () => EmptyState,
  Field: () => Field,
  Link: () => Link,
  LockedField: () => LockedField,
  Menu: () => Menu,
  MenuAction: () => MenuAction,
  MenuLink: () => MenuLink,
  Modal: () => Modal,
  Notice: () => Notice,
  PANEL_DEFAULTS: () => PANEL_DEFAULTS,
  PANEL_LIMITS: () => PANEL_LIMITS,
  PHONE: () => PHONE,
  PageHeader: () => PageHeader,
  Pager: () => Pager,
  Pages: () => Pages,
  PanelButtons: () => PanelButtons,
  Select: () => Select,
  ServerPages: () => ServerPages,
  SettingsGate: () => SettingsGate,
  SidePanel: () => SidePanel,
  Splitter: () => Splitter,
  StatusDot: () => StatusDot,
  Steps: () => Steps,
  TEXT_SIZES: () => TEXT_SIZES,
  Tabs: () => Tabs,
  TextArea: () => TextArea,
  Tip: () => Tip,
  ToolRail: () => ToolRail,
  Toolbar: () => Toolbar,
  VERSION: () => VERSION,
  WIDE_QUERY: () => WIDE_QUERY,
  Workspace: () => Workspace,
  ZOOM_MAX: () => ZOOM_MAX,
  ZOOM_MIN: () => ZOOM_MIN,
  clampWidth: () => clampWidth,
  configureUi: () => configureUi,
  count: () => count,
  createPasskey: () => createPasskey,
  currentTheme: () => currentTheme,
  formatDate: () => formatDate,
  getPref: () => getPref,
  hasPref: () => hasPref,
  inSection: () => inSection,
  isBoolean: () => isBoolean,
  isPlainClick: () => isPlainClick,
  isString: () => isString,
  oneOf: () => oneOf,
  openDrawer: () => openDrawer,
  passkeysSupported: () => passkeysSupported,
  refit: () => refit,
  screenScale: () => screenScale,
  setPref: () => setPref,
  setTextSize: () => setTextSize,
  settingsItem: () => settingsItem,
  settingsReason: () => settingsReason,
  startFit: () => startFit,
  startTheme: () => startTheme,
  tabAt: () => tabAt,
  textSize: () => textSize,
  themeBootScript: () => themeBootScript,
  toCss: () => toCss,
  useDebounced: () => useDebounced,
  usePanelWidths: () => usePanelWidths,
  usePasskey: () => usePasskey,
  usePref: () => usePref,
  useTextSize: () => useTextSize,
  useTheme: () => useTheme,
  useWide: () => useWide,
  useZoom: () => useZoom,
  zoom: () => zoom,
  zoomFor: () => zoomFor
});
var VERSION;
var init_src = __esm({
  "src/index.ts"() {
    "use strict";
    init_config();
    init_prefs();
    init_theme();
    init_link();
    init_toolbar();
    init_panels();
    init_splitter();
    init_primitives();
    init_gates();
    init_confirm();
    init_tabs();
    init_rail();
    init_modal();
    init_paging();
    init_icons();
    init_fit();
    init_passkeys();
    VERSION = "0.8.0";
  }
});

// test/kit.test.tsx
import { test } from "node:test";
import assert from "node:assert/strict";

// node_modules/preact-render-to-string/dist/index.mjs
init_preact();
var o2 = /* @__PURE__ */ Symbol.for("react.recoverable");
function i2(e3) {
  return null != e3 && e3.$$typeof === o2;
}
var a2 = "__s";
var c2 = "__c";
var u2 = "__k";
var l2 = "__d";
var s2 = "__s";
var f2 = /[\s\n\\/='"\0<>]/;
var p2 = /^(xlink|xmlns|xml)([A-Z])/;
var h2 = /^(?:accessK|auto[A-Z]|cell|ch|col|cont|cross|dateT|encT|form[A-Z]|frame|hrefL|inputM|maxL|minL|noV|playsI|popoverT|readO|rowS|src[A-Z]|tabI|useM|item[A-Z])/;
var d2 = /^ac|^ali|arabic|basel|cap|clipPath$|clipRule$|color|dominant|enable|fill|flood|font|glyph[^R]|horiz|image|letter|lighting|marker[^WUH]|overline|panose|pointe|paint|rendering|shape|stop|strikethrough|stroke|text[^L]|transform|underline|unicode|units|^v[^i]|^w|^xH/;
var v2 = /* @__PURE__ */ new Set(["draggable", "spellcheck"]);
function m2(e3) {
  void 0 !== e3.__g ? e3.__g |= 8 : e3[l2] = true;
}
function y2(e3) {
  void 0 !== e3.__g ? e3.__g &= -9 : e3[l2] = false;
}
function _2(e3) {
  return void 0 !== e3.__g ? !!(8 & e3.__g) : true === e3[l2];
}
var g2 = /["&<]/;
function k2(e3) {
  if (0 === e3.length || false === g2.test(e3)) return e3;
  for (var t3 = 0, r3 = 0, n2 = "", o5 = ""; r3 < e3.length; r3++) {
    switch (e3.charCodeAt(r3)) {
      case 34:
        o5 = "&quot;";
        break;
      case 38:
        o5 = "&amp;";
        break;
      case 60:
        o5 = "&lt;";
        break;
      default:
        continue;
    }
    r3 !== t3 && (n2 += e3.slice(t3, r3)), n2 += o5, t3 = r3 + 1;
  }
  return r3 !== t3 && (n2 += e3.slice(t3, r3)), n2;
}
var b = {};
var x2 = /* @__PURE__ */ new Set(["animation-iteration-count", "border-image-outset", "border-image-slice", "border-image-width", "box-flex", "box-flex-group", "box-ordinal-group", "column-count", "fill-opacity", "flex", "flex-grow", "flex-negative", "flex-order", "flex-positive", "flex-shrink", "flood-opacity", "font-weight", "grid-column", "grid-row", "line-clamp", "line-height", "opacity", "order", "orphans", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-miterlimit", "stroke-opacity", "stroke-width", "tab-size", "widows", "z-index", "zoom"]);
var w2 = /[A-Z]/g;
function H2(e3) {
  var t3 = "";
  for (var r3 in e3) {
    var n2 = e3[r3];
    if (null != n2 && "" !== n2) {
      var o5 = "-" == r3[0] ? r3 : b[r3] || (b[r3] = r3.replace(w2, "-$&").toLowerCase()), i4 = ";";
      "number" != typeof n2 || o5.startsWith("--") || x2.has(o5) || (i4 = "px;"), t3 = t3 + o5 + ":" + n2 + i4;
    }
  }
  return t3 || void 0;
}
function C2() {
  this.__d = true;
}
function D2(e3, t3, r3) {
  return { __v: e3, context: t3, __n: r3, props: e3.props, setState: C2, forceUpdate: C2, __d: true, __h: new Array(0) };
}
var E2 = {};
var L2 = [];
var T2 = Array.isArray;
var $2 = Object.assign;
var j2 = "";
var P2 = "<!--$s-->";
var U = "<!--/$s-->";
function Z(e3, t3) {
  void 0 === t3 && (t3 = false);
  var r3 = t3 ? "<!--$s!-->" : P2;
  return T2(e3) ? (e3.unshift(r3), e3.push(U), e3) : e3 && "function" == typeof e3.then ? e3.then(function(e4) {
    return Z(e4, t3);
  }) : r3 + e3 + U;
}
function F2() {
  return { beforeDiff: n.__b, afterDiff: n.diffed, renderHook: n.__r, unmountHook: n.unmount, rootHook: n.__, commitHook: n.__c, catchError: n.__e, errorBoundaries: n.errorBoundaries };
}
function M(e3) {
  var t3 = n[a2];
  n[a2] = true;
  try {
    return e3();
  } finally {
    n[a2] = t3;
  }
}
function W(r3, n2, o5) {
  var i4 = F2();
  try {
    var a5 = M(function() {
      var a6, c4 = k($, null);
      return c4[u2] = [r3], i4.rootHook && i4.rootHook(r3, ((a6 = {})[u2] = c4, a6.nodeType = 1, a6)), z2(r3, n2 || E2, false, void 0, c4, false, o5, i4);
    });
    return T2(a5) ? a5.join(j2) : a5;
  } catch (e3) {
    if (e3.then) throw new Error('Use "renderToStringAsync" for suspenseful rendering.');
    throw e3;
  } finally {
    i4.commitHook && M(function() {
      return i4.commitHook(r3, L2);
    }), L2.length = 0;
  }
}
function B2(e3, t3, r3, n2) {
  var o5, i4 = e3.type, a5 = true;
  return e3[c2] ? (a5 = false, (o5 = e3[c2]).state = o5[s2]) : o5 = new i4(e3.props, t3), e3[c2] = o5, o5.__v = e3, o5.props = e3.props, o5.context = t3, o5.__n = n2, m2(o5), null == o5.state && (o5.state = E2), null == o5[s2] && (o5[s2] = o5.state), i4.getDerivedStateFromProps ? o5.state = $2({}, o5.state, i4.getDerivedStateFromProps(o5.props, o5.state)) : a5 && o5.componentWillMount ? (o5.componentWillMount(), o5.state = o5[s2] !== o5.state ? o5[s2] : o5.state) : !a5 && o5.componentWillUpdate && o5.componentWillUpdate(), r3.renderHook && r3.renderHook(e3), o5.render(o5.props, o5.state, t3);
}
function z2(e3, r3, o5, a5, l4, g4, b2, x4) {
  if (null == e3 || true === e3 || false === e3 || e3 === j2) return j2;
  var w3 = typeof e3;
  if ("object" != w3) return "function" == w3 ? j2 : "string" == w3 ? k2(e3) : e3 + j2;
  if (T2(e3)) {
    var C4, S2 = j2;
    l4[u2] = e3;
    for (var A3 = e3.length, L3 = 0; L3 < A3; L3++) {
      var P4 = e3[L3];
      if (null != P4 && "boolean" != typeof P4) {
        var U2, F4 = z2(P4, r3, o5, a5, l4, g4, b2, x4);
        "string" == typeof F4 ? S2 += F4 : (C4 || (C4 = new Array(A3)), S2 && C4.push(S2), S2 = j2, T2(F4) ? (U2 = C4).push.apply(U2, F4) : C4.push(F4));
      }
    }
    return C4 ? (S2 && C4.push(S2), C4) : S2;
  }
  if (!r(e3)) return j2;
  e3.__ = l4, x4.beforeDiff && x4.beforeDiff(e3);
  var W2 = e3.type, q2 = e3.props;
  if ("function" == typeof W2) {
    var I2, K, G2, J = r3;
    if (W2 === $) {
      if ("tpl" in q2) {
        for (var Q, X = j2, Y = 0; Y < q2.tpl.length; Y++) if (X += q2.tpl[Y], q2.exprs && Y < q2.exprs.length) {
          var ee = q2.exprs[Y];
          if (null == ee) continue;
          if ("object" == typeof ee && (r(ee) || T2(ee))) {
            var te, re = z2(ee, r3, o5, a5, e3, g4, b2, x4);
            "string" == typeof re ? X += re : (Q || (Q = []), X && Q.push(X), X = j2, T2(re) ? (te = Q).push.apply(te, re) : Q.push(re));
          } else X += ee;
        }
        return Q ? (X && Q.push(X), Q) : X;
      }
      if ("UNSTABLE_comment" in q2) return "<!--" + k2(q2.UNSTABLE_comment) + "-->";
      K = q2.children;
    } else {
      if (null != (I2 = W2.contextType)) {
        var ne = r3[I2.__c];
        J = ne ? ne.props.value : I2.__;
      }
      var oe = W2.prototype && "function" == typeof W2.prototype.render;
      if (oe) K = /**#__NOINLINE__**/
      B2(e3, J, x4, r3), G2 = e3[c2];
      else {
        e3[c2] = G2 = /**#__NOINLINE__**/
        D2(e3, J, r3);
        for (var ie = 0; _2(G2) && ie++ < 25; ) {
          y2(G2), x4.renderHook && x4.renderHook(e3);
          try {
            K = W2.call(G2, q2, J);
          } catch (t3) {
            throw g4 && t3 && "function" == typeof t3.then && (e3._suspended = true), t3;
          }
        }
        m2(G2);
      }
      if (null != G2.getChildContext && (r3 = $2({}, r3, G2.getChildContext())), oe && x4.errorBoundaries && (W2.getDerivedStateFromError || G2.componentDidCatch)) {
        K = null != K && K.type === $ && null == K.key && null == K.props.tpl ? K.props.children : K;
        try {
          return z2(K, r3, o5, a5, e3, g4, false, x4);
        } catch (n2) {
          if (i2(n2)) throw n2;
          return W2.getDerivedStateFromError && (G2[s2] = W2.getDerivedStateFromError(n2)), G2.componentDidCatch && G2.componentDidCatch(n2, E2), _2(G2) ? (K = B2(e3, r3, x4), null != (G2 = e3[c2]).getChildContext && (r3 = $2({}, r3, G2.getChildContext())), z2(K = null != K && K.type === $ && null == K.key && null == K.props.tpl ? K.props.children : K, r3, o5, a5, e3, g4, b2, x4)) : j2;
        } finally {
          x4.afterDiff && x4.afterDiff(e3), x4.unmountHook && x4.unmountHook(e3);
        }
      }
    }
    K = null != K && K.type === $ && null == K.key && null == K.props.tpl ? K.props.children : K;
    var ae = G2 && G2.__c && function(t3) {
      if (!i2(t3)) throw t3;
      var n2 = function() {
        return z2(q2.fallback, r3, o5, a5, e3, g4, b2, x4);
      };
      return Z(g4 ? V2(n2) : M(n2), true);
    };
    try {
      var ce = z2(K, r3, o5, a5, e3, g4, b2, x4);
      return x4.afterDiff && x4.afterDiff(e3), x4.unmountHook && x4.unmountHook(e3), g4 && ae && "string" != typeof ce ? R(ce).catch(ae) : e3._suspended ? Z(ce) : ce;
    } catch (t3) {
      if (i2(t3)) {
        if (!ae) throw t3;
        if (!b2 || g4) return ae(t3);
      }
      if (!g4 && b2 && b2.onError) {
        var ue = (function t4(n2) {
          return b2.onError(n2, e3, function(e4, n3) {
            try {
              return M(function() {
                return z2(e4, r3, o5, a5, n3, g4, b2, x4);
              });
            } catch (e5) {
              return t4(e5);
            }
          });
        })(t3);
        return void 0 !== ue ? ue : (x4.catchError && x4.catchError(t3, e3), j2);
      }
      if (!g4) throw t3;
      if (!t3 || "function" != typeof t3.then) throw t3;
      var le = t3.then(function t4() {
        try {
          var n2 = M(function() {
            return z2(K, r3, o5, a5, e3, g4, b2, x4);
          });
          return e3._suspended ? Z(n2) : n2;
        } catch (e4) {
          if (!e4 || "function" != typeof e4.then) throw e4;
          return e4.then(t4);
        }
      });
      return ae ? R(le).catch(ae) : le;
    }
  }
  var se, fe = "<" + W2, pe = j2;
  for (var he in q2) {
    var de = q2[he];
    if ("function" != typeof (de = O2(de) ? de.value : de) || "class" === he || "className" === he) {
      switch (he) {
        case "children":
          se = de;
          continue;
        case "key":
        case "ref":
        case "__self":
        case "__source":
          continue;
        case "htmlFor":
          if ("for" in q2) continue;
          he = "for";
          break;
        case "className":
          if ("class" in q2) continue;
          he = "class";
          break;
        case "defaultChecked":
          he = "checked";
          break;
        case "defaultSelected":
          he = "selected";
          break;
        case "defaultValue":
        case "value":
          switch (he = "value", W2) {
            case "textarea":
              se = de;
              continue;
            case "select":
              a5 = de;
              continue;
            case "option":
              a5 != de || "selected" in q2 || (fe += " selected");
          }
          break;
        case "dangerouslySetInnerHTML":
          pe = de && de.__html;
          continue;
        case "style":
          "object" == typeof de && (de = H2(de));
          break;
        case "acceptCharset":
          he = "accept-charset";
          break;
        case "httpEquiv":
          he = "http-equiv";
          break;
        default:
          if (f2.test(he) || "o" == he[0] && "n" == he[1]) continue;
          p2.test(he) ? he = he.replace(p2, "$1:$2").toLowerCase() : "-" !== he[4] && !v2.has(he) || null == de ? o5 ? d2.test(he) && (he = "panose1" === he ? "panose-1" : he.replace(/([A-Z])/g, "-$1").toLowerCase()) : h2.test(he) && (he = he.toLowerCase()) : de += j2;
      }
      null != de && false !== de && (fe = true === de || de === j2 ? fe + " " + he : fe + " " + he + '="' + k2(de + j2) + '"');
    }
  }
  if (f2.test(W2)) throw new Error(W2 + " is not a valid HTML tag name in " + fe + ">");
  if (pe || ("string" == typeof se ? pe = k2(se) : null != se && false !== se && true !== se && (pe = z2(se, r3, "svg" === W2 || "foreignObject" !== W2 && o5, a5, e3, g4, b2, x4))), x4.afterDiff && x4.afterDiff(e3), x4.unmountHook && x4.unmountHook(e3), !pe && N2.has(W2)) return fe + "/>";
  var ve = "</" + W2 + ">", me = fe + ">";
  return T2(pe) ? [me].concat(pe, [ve]) : "string" != typeof pe ? [me, pe, ve] : me + pe + ve;
}
var N2 = /* @__PURE__ */ new Set(["area", "base", "br", "col", "command", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"]);
var q = W;
function O2(e3) {
  return null !== e3 && "object" == typeof e3 && "function" == typeof e3.peek && "value" in e3;
}
function R(e3) {
  return Promise.resolve(e3).then(function(e4) {
    return T2(e4) ? Promise.all(e4.map(R)).then(function(e5) {
      return e5.join(j2);
    }) : e4;
  });
}
function V2(e3) {
  try {
    return M(e3);
  } catch (t3) {
    if (!t3 || "function" != typeof t3.then) throw t3;
    return Promise.resolve(t3).then(function() {
      return V2(e3);
    });
  }
}

// test/kit.test.tsx
init_src();
init_jsxRuntime();
test("inSection: home only matches itself; sections match their sub-pages", () => {
  assert.equal(inSection("/", "/"), true);
  assert.equal(inSection("/people", "/"), false);
  assert.equal(inSection("/people/usr_1", "/people"), true);
  assert.equal(inSection("/peoples", "/people"), false);
  assert.equal(inSection("/teams", "/people", ["/teams"]), true);
});
test("clampWidth keeps panels within limits and leaves the page its room", () => {
  assert.equal(clampWidth("left", 100, 320, 2e3), PANEL_LIMITS.left[0]);
  assert.equal(clampWidth("left", 9999, 320, 4e3), PANEL_LIMITS.left[1]);
  const total = 1400;
  const left = clampWidth("left", 520, 320, total);
  assert.ok(left + 320 + CONTENT_MIN + 12 <= total || left === PANEL_LIMITS.left[0]);
});
test("settings reason names who to ask", () => {
  assert.equal(settingsReason("Sam Lee"), "Only owners can change settings. Ask Sam Lee.");
  assert.match(settingsReason(null), /Ask your account owner/);
  assert.deepEqual(settingsItem("/settings", true), { href: "/settings", label: "Settings" });
  assert.equal(settingsItem("/settings", false, "Sam").disabled, settingsReason("Sam"));
});
test("toolbar: disabled items show, greyed, with the reason; current section is marked", () => {
  const html = q(
    /* @__PURE__ */ a4(
      Toolbar,
      {
        brand: /* @__PURE__ */ a4("b", { children: "Hub" }),
        path: "/people/usr_1",
        items: [{ href: "/", label: "Home" }, { href: "/people", label: "People", count: 3 }, settingsItem("/business", false, "Sam")]
      }
    )
  );
  assert.match(html, /aria-disabled="true"[^>]*>Settings/);
  assert.match(html, /Ask Sam\./);
  assert.match(html, /aria-current="page"[^>]*>People/);
  assert.match(html, /3 waiting/);
  assert.doesNotMatch(html, /href="\/business"/);
});
test("SettingsGate hides the screen from people who cannot change settings", () => {
  assert.doesNotMatch(q(/* @__PURE__ */ a4(SettingsGate, { allowed: false, owner: "Sam", children: /* @__PURE__ */ a4("p", { children: "secret" }) })), /secret/);
  assert.match(q(/* @__PURE__ */ a4(SettingsGate, { allowed: true, children: /* @__PURE__ */ a4("p", { children: "secret" }) })), /secret/);
});
test("LockedField: two lock styles, both disable what is inside", () => {
  const owner = q(/* @__PURE__ */ a4(LockedField, { lock: "owner", children: /* @__PURE__ */ a4("input", {}) }));
  assert.match(owner, /<fieldset[^>]*disabled/);
  assert.match(owner, /Only owners can change this/);
  const hub = q(/* @__PURE__ */ a4(LockedField, { lock: { hub: "/business" }, children: /* @__PURE__ */ a4("input", {}) }));
  assert.match(hub, /href="\/business"/);
  assert.match(hub, /Change in StudioHub/);
  assert.equal(q(/* @__PURE__ */ a4(LockedField, { lock: null, children: /* @__PURE__ */ a4("input", {}) })), "<input/>");
});
test("empty states carry their next step; notices their action; status has a word", () => {
  assert.match(q(/* @__PURE__ */ a4(EmptyState, { title: "No apps yet", action: /* @__PURE__ */ a4(Button, { variant: "primary", children: "Add your first app" }) })), /Add your first app/);
  assert.match(q(/* @__PURE__ */ a4(Notice, { tone: "error", action: /* @__PURE__ */ a4(Button, { children: "Try again" }), children: "Couldn't save." })), /role="alert"/);
  assert.match(q(/* @__PURE__ */ a4(StatusDot, { status: "down", label: "Not responding" })), /Not responding/);
});
test("tabs: the address picks the tab, links carry the base path, and only an opened tab is drawn", () => {
  const hrefs = ["/settings", "/settings/email", "/people/1?tab=apps"];
  assert.equal(tabAt(hrefs, "/settings/email"), "/settings/email");
  assert.equal(tabAt(hrefs, "/settings/email?saved=1"), "/settings/email");
  assert.equal(tabAt(hrefs, "/people/1?tab=apps"), "/people/1?tab=apps");
  assert.equal(tabAt(hrefs, "/elsewhere"), "/settings");
  configureUi({ basePath: "/ledger" });
  const html = q(/* @__PURE__ */ a4(Tabs, { label: "Settings", address: "/settings/email", tabs: [["/settings", "Business", () => /* @__PURE__ */ a4("p", { children: "one" })], ["/settings/email", "Email", () => /* @__PURE__ */ a4("p", { children: "two" })]] }));
  configureUi({ basePath: "" });
  assert.match(html, /href="\/ledger\/settings\/email"[^>]*aria-current="page"/);
  assert.match(html, /two/);
  assert.doesNotMatch(html, /one/);
});
test("pager: nothing for one page; back and next stop at the ends", () => {
  const at = (page, pages) => q(/* @__PURE__ */ a4(Pager, { page, pages, total: 30, onPage: () => void 0 }));
  assert.equal(at(0, 1), "");
  assert.match(at(0, 3), /disabled[^>]*>‹ Back/);
  assert.match(at(2, 3), /disabled[^>]*>Next ›/);
  assert.match(at(1, 3), /30 in all/);
});
test("steps not reached yet cannot be opened; an unknown app shows its letter", () => {
  assert.equal(q(/* @__PURE__ */ a4(Steps, { label: "Parts", steps: ["When", "Then", "Finish"], at: 0, reached: 0, onStep: () => void 0 })).match(/disabled/g)?.length, 2);
  assert.match(q(/* @__PURE__ */ a4(AppIcon, { slug: "ledger", name: "Ledger" })), /<svg/);
  assert.match(q(/* @__PURE__ */ a4(AppIcon, { slug: "other", name: "other" })), />O</);
});
test("version", () => assert.equal(VERSION, "0.8.0"));
test("fit to screen: scales to the window within 80% and 140%; phones and set sizes", async () => {
  const { zoomFor: zoomFor2, DESIGN: DESIGN2 } = await Promise.resolve().then(() => (init_fit(), fit_exports));
  assert.equal(zoomFor2(0, DESIGN2.width, DESIGN2.height), 1);
  assert.equal(zoomFor2(0, 1366, 768), 0.85);
  assert.equal(zoomFor2(0, 1920, 1080), 1.2);
  assert.equal(zoomFor2(0, 2560, 1440), 1.4);
  assert.equal(zoomFor2(0, 1024, 600), 0.8);
  assert.equal(zoomFor2(0, 760, 1e3), 1);
  assert.equal(zoomFor2(115, 1920, 1080), 1.15);
  assert.equal(zoomFor2(90, 390, 844), 0.9);
  for (const w3 of [1400, 1500, 1700, 1920, 2200, 3e3]) for (const h4 of [800, 900, 1100, 1440]) {
    const z4 = zoomFor2(0, w3, h4);
    if (z4 > 1) assert.ok(w3 / z4 >= DESIGN2.width - 1, `${w3}x${h4}`);
  }
});
test("ToolRail: one button per part, the current one marked, counts shown", async () => {
  const { ToolRail: ToolRail2, Workspace: Workspace2 } = await Promise.resolve().then(() => (init_src(), src_exports));
  configureUi({ basePath: "/inbox" });
  const html = q(/* @__PURE__ */ a4(ToolRail2, { items: [
    { href: "/mail", label: "Mail", icon: "\u2709", count: 3, active: true },
    { href: "/calendar", label: "Calendar", icon: "\u{1F4C5}" }
  ] }));
  assert.match(html, /href="\/inbox\/mail"[^>]*aria-current="page"/);
  assert.match(html, /href="\/inbox\/calendar"/);
  assert.match(html, />3</);
  configureUi({ basePath: "" });
  const page = q(/* @__PURE__ */ a4(
    Workspace2,
    {
      left: { title: "Folders", body: "f" },
      right: { title: "How to", body: "h" },
      rail: /* @__PURE__ */ a4(ToolRail2, { items: [] }),
      children: /* @__PURE__ */ a4("main", { children: "page" })
    }
  ));
  assert.doesNotMatch(page, /How to/);
  assert.match(page, /ui-rail/);
});
