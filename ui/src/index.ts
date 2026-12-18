/**
 * @studioapps/ui: the shared look and building blocks of every Studio app and StudioHub.
 * Import the styles once with `import '@studioapps/ui/ui.css'` (or link the copied file), then
 * call `configureUi` at start-up. `app.css` adds the window that doesn't scroll, tabs, pages and boxes. Design: StudioHub-Functional-Design.md §3.
 */

export { configureUi, type UiConfig } from './config';
export { getPref, hasPref, setPref, usePref, oneOf, isBoolean, isString } from './prefs';
export { startTheme, useTheme, currentTheme, themeBootScript, type Theme } from './theme';
export { Link, isPlainClick, type LinkProps } from './link';
export {
  Toolbar, Brand, Menu, MenuAction, MenuLink, DisabledItem, inSection,
  type ToolbarItem, type ToolbarLink, type ToolbarMenu,
} from './toolbar';
export { Workspace, SidePanel, PanelButtons, openDrawer, useWide, WIDE_QUERY, type PanelContent } from './panels';
export { Splitter, usePanelWidths, clampWidth, PANEL_DEFAULTS, PANEL_LIMITS, CONTENT_MIN, type PanelWidths } from './splitter';
export {
  PageHeader, EmptyState, Notice, Card, Badge, StatusDot, Field, TextArea, Select, Checkbox, Button, CopyText,
  useDebounced, formatDate, count, type Tone, type Status,
} from './primitives';
export { SettingsGate, DisabledSettings, LockedField, settingsItem, settingsReason, type Lock } from './gates';
export { ConfirmDangerous } from './confirm';
export { Tabs, tabAt, type Tab } from './tabs';
export { ToolRail, type RailItem } from './rail';
export { Modal, Steps } from './modal';
export { Pager, Pages, ServerPages } from './paging';
export { AppIcon, Tip } from './icons';
export {
  startFit, refit, zoom, toCss, screenScale, zoomFor, textSize, setTextSize, useTextSize, useZoom,
  TEXT_SIZES, DESIGN, ZOOM_MIN, ZOOM_MAX, PHONE, type TextSize,
} from './fit';
export { passkeysSupported, createPasskey, usePasskey } from './passkeys';

export const VERSION = '0.8.0';
