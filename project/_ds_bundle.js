/* @ds-bundle: {"format":3,"namespace":"CivvyDesignSystem_c7a08a","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Avatar","sourcePath":"components/display/Avatar.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"adc3c26307df","components/actions/IconButton.jsx":"6c2c93024c02","components/display/Avatar.jsx":"194ae4bba85b","components/display/Badge.jsx":"8a8cc6328b01","components/display/Card.jsx":"d6241dc41ee2","components/forms/Input.jsx":"46c728e7053a","components/forms/Switch.jsx":"a7c46f05b990","components/navigation/Tabs.jsx":"65a4ad445cce","ui_kits/civvy-app/ActionScreen.jsx":"2539c0517241","ui_kits/civvy-app/AppChrome.jsx":"8023bf71566a","ui_kits/civvy-app/ComposeScreen.jsx":"5b04c60d62dd","ui_kits/civvy-app/ExploreScreen.jsx":"6e95e3be9462","ui_kits/civvy-app/FeedScreen.jsx":"3cc76dcddccd","ui_kits/civvy-app/Icons.jsx":"93c8db508b2c","ui_kits/civvy-app/PostCard.jsx":"70e9cb784f38","ui_kits/civvy-app/ProfileScreen.jsx":"8c6925a7a854","ui_kits/civvy-app/data.jsx":"0db47bef42c8","ui_kits/civvy-app/ios-frame.jsx":"be3343be4b51"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CivvyDesignSystem_c7a08a = window.CivvyDesignSystem_c7a08a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Inject component CSS once. Relies on Civvy tokens from styles.css. */
const CSS = `
.cvy-btn{
  --_bg:var(--brand); --_fg:var(--text-on-brand); --_bd:transparent; --_bgh:var(--brand-strong);
  display:inline-flex; align-items:center; justify-content:center; gap:var(--space-2);
  font-family:var(--font-sans); font-weight:var(--weight-semibold); letter-spacing:-0.005em;
  border:1px solid var(--_bd); background:var(--_bg); color:var(--_fg);
  border-radius:var(--radius-md); cursor:pointer; white-space:nowrap;
  transition:background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out);
  text-decoration:none; user-select:none;
}
.cvy-btn:hover{ background:var(--_bgh); }
.cvy-btn:active{ transform:scale(0.97); }
.cvy-btn:focus-visible{ outline:none; box-shadow:var(--ring-focus); }
.cvy-btn[disabled],.cvy-btn[aria-disabled="true"]{ opacity:0.45; pointer-events:none; }
.cvy-btn--sm{ height:var(--control-sm); padding:0 var(--space-3); font-size:var(--text-sm); border-radius:var(--radius-sm); }
.cvy-btn--md{ height:var(--control-md); padding:0 var(--space-5); font-size:var(--text-sm); }
.cvy-btn--lg{ height:var(--control-lg); padding:0 var(--space-6); font-size:var(--text-base); }
.cvy-btn--pill{ border-radius:var(--radius-pill); }
.cvy-btn--full{ width:100%; }
.cvy-btn--secondary{ --_bg:var(--surface-card); --_fg:var(--text-strong); --_bd:var(--border-default); --_bgh:var(--neutral-100); }
.cvy-btn--ghost{ --_bg:transparent; --_fg:var(--text-strong); --_bd:transparent; --_bgh:var(--neutral-100); }
.cvy-btn--danger{ --_bg:var(--danger-500); --_fg:#fff; --_bd:transparent; --_bgh:var(--danger-700); }
.cvy-btn--gradient{ background:var(--grad-civic); --_fg:#fff; --_bd:transparent; }
.cvy-btn--gradient:hover{ background:var(--grad-civic); filter:brightness(1.06); box-shadow:var(--shadow-brand); }
.cvy-btn__icon{ display:inline-flex; width:1.15em; height:1.15em; }
.cvy-btn__icon svg{ width:100%; height:100%; }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "button");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Button({
  variant = "primary",
  size = "md",
  pill = false,
  fullWidth = false,
  iconLeft = null,
  iconRight = null,
  disabled = false,
  as = "button",
  className = "",
  children,
  ...rest
}) {
  useCSS();
  const Tag = as;
  const cls = ["cvy-btn", `cvy-btn--${size}`, variant !== "primary" && `cvy-btn--${variant}`, pill && "cvy-btn--pill", fullWidth && "cvy-btn--full", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    disabled: Tag === "button" ? disabled : undefined,
    "aria-disabled": disabled || undefined
  }, rest), iconLeft && /*#__PURE__*/React.createElement("span", {
    className: "cvy-btn__icon"
  }, iconLeft), children, iconRight && /*#__PURE__*/React.createElement("span", {
    className: "cvy-btn__icon"
  }, iconRight));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.cvy-iconbtn{
  display:inline-flex; align-items:center; justify-content:center;
  background:transparent; border:1px solid transparent; color:var(--text-body);
  border-radius:var(--radius-md); cursor:pointer;
  transition:background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out);
}
.cvy-iconbtn:hover{ background:var(--neutral-100); color:var(--text-strong); }
.cvy-iconbtn:active{ transform:scale(0.9); }
.cvy-iconbtn:focus-visible{ outline:none; box-shadow:var(--ring-focus); }
.cvy-iconbtn[disabled]{ opacity:0.4; pointer-events:none; }
.cvy-iconbtn--sm{ width:var(--control-sm); height:var(--control-sm); }
.cvy-iconbtn--md{ width:var(--control-md); height:var(--control-md); }
.cvy-iconbtn--lg{ width:var(--control-lg); height:var(--control-lg); }
.cvy-iconbtn--solid{ background:var(--neutral-100); }
.cvy-iconbtn--solid:hover{ background:var(--neutral-200); }
.cvy-iconbtn--active{ color:var(--brand); }
.cvy-iconbtn--active:hover{ color:var(--brand-strong); }
.cvy-iconbtn--round{ border-radius:var(--radius-circle); }
.cvy-iconbtn svg{ width:1.35em; height:1.35em; }
.cvy-iconbtn--sm svg{ width:1.15em; height:1.15em; }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "iconbutton");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function IconButton({
  size = "md",
  solid = false,
  round = false,
  active = false,
  label,
  disabled = false,
  className = "",
  children,
  ...rest
}) {
  useCSS();
  const cls = ["cvy-iconbtn", `cvy-iconbtn--${size}`, solid && "cvy-iconbtn--solid", round && "cvy-iconbtn--round", active && "cvy-iconbtn--active", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    "aria-label": label,
    title: label,
    disabled: disabled
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.cvy-avatar{ position:relative; display:inline-flex; flex:none; }
.cvy-avatar__img{
  width:100%; height:100%; border-radius:50%; object-fit:cover; display:block;
  background:var(--slate-200); border:2px solid var(--surface-card);
}
.cvy-avatar__fallback{
  width:100%; height:100%; border-radius:50%; display:flex; align-items:center; justify-content:center;
  background:var(--grad-civic); color:#fff; font-family:var(--font-display); font-weight:var(--weight-bold);
  border:2px solid var(--surface-card); text-transform:uppercase;
}
.cvy-avatar--xs{ width:24px; height:24px; font-size:10px; }
.cvy-avatar--sm{ width:32px; height:32px; font-size:13px; }
.cvy-avatar--md{ width:44px; height:44px; font-size:17px; }
.cvy-avatar--lg{ width:64px; height:64px; font-size:24px; }
.cvy-avatar--xl{ width:96px; height:96px; font-size:36px; }
/* Ring — story/live style gradient halo */
.cvy-avatar--ring{ padding:3px; border-radius:50%; background:var(--grad-civic); }
.cvy-avatar--ring.cvy-avatar--quiet{ background:var(--neutral-300); }
.cvy-avatar--ring .cvy-avatar__img,
.cvy-avatar--ring .cvy-avatar__fallback{ border-color:var(--surface-card); }
/* Verified / org badge */
.cvy-avatar__verify{
  position:absolute; right:-2px; bottom:-2px; width:38%; height:38%;
  background:var(--slate-600); color:#fff; border-radius:50%;
  display:flex; align-items:center; justify-content:center; border:2px solid var(--surface-card);
}
.cvy-avatar__verify svg{ width:64%; height:64%; }
.cvy-avatar__verify--org{ background:var(--amber-500); }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "avatar");
  el.textContent = CSS;
  document.head.appendChild(el);
}
const check = "M20 6 9 17l-5-5";
function Avatar({
  src,
  alt = "",
  name = "",
  size = "md",
  ring = "none",
  // "none" | "brand" | "quiet"
  verified = false,
  // false | true | "org"
  className = "",
  ...rest
}) {
  useCSS();
  const initials = name ? name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("") : alt ? alt[0] : "?";
  const cls = ["cvy-avatar", `cvy-avatar--${size}`, ring !== "none" && "cvy-avatar--ring", ring === "quiet" && "cvy-avatar--quiet", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    className: "cvy-avatar__img",
    src: src,
    alt: alt
  }) : /*#__PURE__*/React.createElement("span", {
    className: "cvy-avatar__fallback"
  }, initials), verified && /*#__PURE__*/React.createElement("span", {
    className: "cvy-avatar__verify" + (verified === "org" ? " cvy-avatar__verify--org" : "")
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: check
  }))));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.cvy-badge{
  display:inline-flex; align-items:center; gap:6px; font-family:var(--font-sans);
  font-weight:var(--weight-semibold); font-size:var(--text-xs); line-height:1;
  padding:5px 10px; border-radius:var(--radius-pill); white-space:nowrap;
  background:var(--neutral-100); color:var(--text-body); border:1px solid transparent;
}
.cvy-badge__dot{ width:7px; height:7px; border-radius:50%; background:currentColor; flex:none; }
.cvy-badge svg{ width:13px; height:13px; }
.cvy-badge--solid{ color:#fff; }
.cvy-badge--soft{ background:color-mix(in srgb, var(--_c) 14%, white); color:var(--_c); }
.cvy-badge--outline{ background:transparent; border-color:var(--border-default); color:var(--text-muted); }
/* Category presets via --_c */
.cvy-badge[data-cat="environment"]{ --_c:var(--cat-environment); }
.cvy-badge[data-cat="economy"]{ --_c:var(--cat-economy); }
.cvy-badge[data-cat="justice"]{ --_c:var(--cat-justice); }
.cvy-badge[data-cat="community"]{ --_c:var(--cat-community); }
.cvy-badge[data-cat="democracy"]{ --_c:var(--cat-democracy); }
.cvy-badge--solid[data-cat]{ background:var(--_c); }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "badge");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Badge({
  variant = "soft",
  // "soft" | "solid" | "outline" | "neutral"
  category,
  // environment | economy | justice | community | democracy
  dot = false,
  icon = null,
  className = "",
  children,
  ...rest
}) {
  useCSS();
  const cls = ["cvy-badge", variant !== "neutral" && `cvy-badge--${variant}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls,
    "data-cat": category || undefined
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "cvy-badge__dot"
  }), icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.cvy-card{
  background:var(--surface-card); border:1px solid var(--border-subtle);
  border-radius:var(--radius-lg); overflow:hidden; font-family:var(--font-sans);
}
.cvy-card--raised{ box-shadow:var(--shadow-md); border-color:transparent; }
.cvy-card--flat{ box-shadow:none; }
.cvy-card--interactive{ transition:box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out); cursor:pointer; }
.cvy-card--interactive:hover{ box-shadow:var(--shadow-lg); transform:translateY(-2px); }
.cvy-card--pad-none{ padding:0; }
.cvy-card--pad-sm{ padding:var(--space-3); }
.cvy-card--pad-md{ padding:var(--space-5); }
.cvy-card--pad-lg{ padding:var(--space-6); }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "card");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Card({
  elevation = "outline",
  // "outline" | "raised" | "flat"
  padding = "md",
  // "none" | "sm" | "md" | "lg"
  interactive = false,
  as = "div",
  className = "",
  children,
  ...rest
}) {
  useCSS();
  const Tag = as;
  const cls = ["cvy-card", elevation === "raised" && "cvy-card--raised", elevation === "flat" && "cvy-card--flat", `cvy-card--pad-${padding}`, interactive && "cvy-card--interactive", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.cvy-field{ display:flex; flex-direction:column; gap:var(--space-2); font-family:var(--font-sans); }
.cvy-field__label{ font:var(--type-label); color:var(--text-strong); }
.cvy-field__req{ color:var(--brand); margin-left:2px; }
.cvy-input{
  display:flex; align-items:center; gap:var(--space-2);
  background:var(--surface-card); border:1px solid var(--border-default);
  border-radius:var(--radius-md); padding:0 var(--space-3); height:var(--control-md);
  transition:border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.cvy-input:focus-within{ border-color:var(--focus-ring); box-shadow:var(--ring-focus); }
.cvy-input input{ flex:1; border:none; outline:none; background:transparent; font-size:var(--text-sm); color:var(--text-strong); min-width:0; }
.cvy-input input::placeholder{ color:var(--text-subtle); }
.cvy-input__icon{ display:inline-flex; color:var(--text-subtle); }
.cvy-input__icon svg{ width:1.1em; height:1.1em; }
.cvy-input--sm{ height:var(--control-sm); }
.cvy-input--lg{ height:var(--control-lg); }
.cvy-input--invalid{ border-color:var(--danger-500); }
.cvy-input--invalid:focus-within{ box-shadow:0 0 0 3px rgba(197,64,47,0.25); }
.cvy-input--disabled{ background:var(--neutral-100); opacity:0.7; pointer-events:none; }
.cvy-field__help{ font:var(--type-body-sm); color:var(--text-subtle); }
.cvy-field__help--error{ color:var(--danger-700); }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "input");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Input({
  label,
  size = "md",
  iconLeft = null,
  iconRight = null,
  invalid = false,
  disabled = false,
  required = false,
  helpText,
  errorText,
  id,
  className = "",
  ...rest
}) {
  useCSS();
  const fid = id || (label ? `cvy-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const boxCls = ["cvy-input", `cvy-input--${size}`, invalid && "cvy-input--invalid", disabled && "cvy-input--disabled", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: "cvy-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "cvy-field__label",
    htmlFor: fid
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "cvy-field__req"
  }, "*")), /*#__PURE__*/React.createElement("div", {
    className: boxCls
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    className: "cvy-input__icon"
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    disabled: disabled,
    "aria-invalid": invalid || undefined
  }, rest)), iconRight && /*#__PURE__*/React.createElement("span", {
    className: "cvy-input__icon"
  }, iconRight)), invalid && errorText ? /*#__PURE__*/React.createElement("span", {
    className: "cvy-field__help cvy-field__help--error"
  }, errorText) : helpText && /*#__PURE__*/React.createElement("span", {
    className: "cvy-field__help"
  }, helpText));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.cvy-switch{ display:inline-flex; align-items:center; gap:var(--space-3); cursor:pointer; font-family:var(--font-sans); user-select:none; }
.cvy-switch input{ position:absolute; opacity:0; width:0; height:0; }
.cvy-switch__track{
  position:relative; width:42px; height:24px; border-radius:var(--radius-pill);
  background:var(--neutral-300); transition:background var(--dur-base) var(--ease-out);
  flex:none;
}
.cvy-switch__thumb{
  position:absolute; top:2px; left:2px; width:20px; height:20px; border-radius:50%;
  background:#fff; box-shadow:var(--shadow-sm);
  transition:transform var(--dur-base) var(--ease-spring);
}
.cvy-switch input:checked + .cvy-switch__track{ background:var(--brand); }
.cvy-switch input:checked + .cvy-switch__track .cvy-switch__thumb{ transform:translateX(18px); }
.cvy-switch input:focus-visible + .cvy-switch__track{ box-shadow:var(--ring-focus); }
.cvy-switch--disabled{ opacity:0.5; pointer-events:none; }
.cvy-switch__label{ font:var(--type-body-sm); color:var(--text-strong); }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "switch");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  disabled = false,
  className = "",
  ...rest
}) {
  useCSS();
  const cls = ["cvy-switch", disabled && "cvy-switch--disabled", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: cls
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "cvy-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cvy-switch__thumb"
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "cvy-switch__label"
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.cvy-tabs{ font-family:var(--font-sans); }
.cvy-tabs__list{ display:flex; align-items:stretch; gap:var(--space-1); }
.cvy-tab{
  appearance:none; border:none; background:transparent; cursor:pointer;
  display:inline-flex; align-items:center; justify-content:center; gap:var(--space-2);
  font-weight:var(--weight-semibold); font-size:var(--text-sm); color:var(--text-muted);
  padding:var(--space-3) var(--space-3); position:relative;
  transition:color var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out);
}
.cvy-tab:hover{ color:var(--text-strong); }
.cvy-tab:focus-visible{ outline:none; box-shadow:var(--ring-focus); border-radius:var(--radius-sm); }
.cvy-tab__count{ font:var(--type-mono); font-size:11px; color:var(--text-subtle); }
.cvy-tab svg{ width:1.1em; height:1.1em; }

/* underline (default) */
.cvy-tabs--underline .cvy-tabs__list{ border-bottom:1px solid var(--border-subtle); gap:var(--space-5); }
.cvy-tabs--underline .cvy-tab{ padding-left:0; padding-right:0; }
.cvy-tabs--underline .cvy-tab::after{
  content:""; position:absolute; left:0; right:0; bottom:-1px; height:2px; border-radius:2px;
  background:var(--brand); transform:scaleX(0); transition:transform var(--dur-base) var(--ease-out);
}
.cvy-tabs--underline .cvy-tab[aria-selected="true"]{ color:var(--text-strong); }
.cvy-tabs--underline .cvy-tab[aria-selected="true"]::after{ transform:scaleX(1); }

/* segmented */
.cvy-tabs--segmented .cvy-tabs__list{ background:var(--surface-sunken); padding:4px; border-radius:var(--radius-md); gap:2px; }
.cvy-tabs--segmented .cvy-tab{ padding:var(--space-2) var(--space-4); border-radius:var(--radius-sm); flex:1; }
.cvy-tabs--segmented .cvy-tab[aria-selected="true"]{ background:var(--surface-card); color:var(--text-strong); box-shadow:var(--shadow-sm); }

/* pill */
.cvy-tabs--pill .cvy-tab{ padding:var(--space-2) var(--space-4); border-radius:var(--radius-pill); }
.cvy-tabs--pill .cvy-tab[aria-selected="true"]{ background:var(--brand); color:var(--text-on-brand); }
`;
let injected = false;
function useCSS() {
  if (typeof document === "undefined" || injected) return;
  injected = true;
  const el = document.createElement("style");
  el.setAttribute("data-cvy", "tabs");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = "underline",
  // "underline" | "segmented" | "pill"
  className = "",
  ...rest
}) {
  useCSS();
  const [internal, setInternal] = React.useState(defaultValue ?? (items[0] && items[0].id));
  const active = value !== undefined ? value : internal;
  const select = id => {
    if (value === undefined) setInternal(id);
    onChange && onChange(id);
  };
  const cls = ["cvy-tabs", `cvy-tabs--${variant}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "cvy-tabs__list",
    role: "tablist"
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    role: "tab",
    type: "button",
    "aria-selected": active === it.id,
    className: "cvy-tab",
    onClick: () => select(it.id)
  }, it.icon, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
    className: "cvy-tab__count"
  }, it.count)))));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/ActionScreen.jsx
try { (() => {
/* Civvy app — Take Action hub. Exposed on window.CivvyAction. */
(function () {
  const {
    Icon
  } = window.CivvyIcons;
  const D = window.CivvyData;
  const CAT_LABEL = {
    environment: "Environment",
    economy: "Economy",
    justice: "Justice",
    community: "Community",
    democracy: "Democracy"
  };
  function ActionRow({
    post
  }) {
    const {
      Avatar,
      Badge,
      Button
    } = window.CivvyDesignSystem_c7a08a;
    const u = D.users[post.user];
    const [acted, setActed] = React.useState(false);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--surface-card)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: u.name,
      size: "sm",
      verified: u.verified
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-label)",
        color: "var(--text-strong)"
      }
    }, u.handle), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-body-sm)",
        fontSize: 12,
        color: "var(--text-subtle)"
      }
    }, u.loc)), /*#__PURE__*/React.createElement(Badge, {
      category: post.category
    }, CAT_LABEL[post.category])), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "var(--type-body)",
        fontSize: 14,
        color: "var(--text-body)",
        textWrap: "pretty"
      }
    }, post.caption), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-mono)",
        fontSize: 12,
        color: "var(--text-muted)",
        marginTop: 12
      }
    }, post.action.stat), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 7,
        borderRadius: 99,
        background: "var(--neutral-200)",
        marginTop: 8,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: post.action.pct + "%",
        height: "100%",
        borderRadius: 99,
        background: "var(--grad-civic)"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: acted ? "secondary" : "gradient",
      pill: true,
      fullWidth: true,
      onClick: () => setActed(true),
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: acted ? "check" : post.action.icon,
        size: 17,
        color: "currentColor",
        stroke: 2
      })
    }, acted ? "Counted — thank you" : post.action.label)));
  }
  function ActionScreen({
    topInset
  }) {
    const actionable = D.posts.filter(p => p.action);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: topInset,
        paddingBottom: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "16px 14px 12px",
        background: "var(--surface-page)"
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        font: "var(--type-h1)",
        fontSize: 30,
        color: "var(--text-strong)",
        letterSpacing: "-0.02em"
      }
    }, "Take action"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "var(--type-body)",
        fontSize: 14,
        color: "var(--text-muted)",
        marginTop: 6
      }
    }, "Live near you. Every tap is counted, matched, or cast."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 16,
        marginTop: 14
      }
    }, [["3", "Acting now"], ["$48K", "You've moved"], ["96", "Allies acting"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
      key: l
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--weight-semibold) 22px/1 var(--font-mono)",
        color: "var(--text-strong)"
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      className: "civvy-eyebrow",
      style: {
        marginTop: 5
      }
    }, l))))), actionable.map(p => /*#__PURE__*/React.createElement(ActionRow, {
      key: p.id,
      post: p
    })));
  }
  window.CivvyAction = {
    ActionScreen
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/ActionScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/AppChrome.jsx
try { (() => {
/* Civvy app — TopBar + TabBar chrome. Exposed on window.CivvyChrome. */
(function () {
  const {
    Icon
  } = window.CivvyIcons;
  const DS = () => window.CivvyDesignSystem_c7a08a;
  const STATUS_INSET = 56; // clears the iOS status bar
  const TABBAR_H = 64;
  function TopBar({
    onBell,
    unread = 3
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        top: 0,
        zIndex: 30,
        paddingTop: STATUS_INSET,
        background: "var(--glass-bg)",
        backdropFilter: "var(--blur-md)",
        WebkitBackdropFilter: "var(--blur-md)",
        borderBottom: "1px solid var(--glass-border)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 16px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "civvy-gradient-text",
      style: {
        font: "var(--weight-extra) 27px/1 var(--font-display)",
        letterSpacing: "-0.02em"
      }
    }, "Civvy"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("button", {
      "aria-label": "Activity",
      onClick: onBell,
      style: iconBtn
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: "relative",
        display: "inline-flex"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "bell",
      size: 23,
      color: "var(--text-strong)"
    }), unread > 0 && /*#__PURE__*/React.createElement("span", {
      style: dot
    }))), /*#__PURE__*/React.createElement("button", {
      "aria-label": "Messages",
      style: iconBtn
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "send",
      size: 22,
      color: "var(--text-strong)"
    })))));
  }
  function TabBar({
    active,
    onChange
  }) {
    const tabs = [{
      id: "feed",
      icon: "home"
    }, {
      id: "explore",
      icon: "search"
    }, {
      id: "compose",
      icon: "plus",
      center: true
    }, {
      id: "action",
      icon: "megaphone"
    }, {
      id: "profile",
      icon: "user"
    }];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        bottom: 0,
        zIndex: 30,
        height: TABBAR_H,
        paddingBottom: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        background: "var(--glass-bg)",
        backdropFilter: "var(--blur-md)",
        WebkitBackdropFilter: "var(--blur-md)",
        borderTop: "1px solid var(--glass-border)"
      }
    }, tabs.map(t => {
      if (t.center) {
        return /*#__PURE__*/React.createElement("button", {
          key: t.id,
          "aria-label": "Compose",
          onClick: () => onChange(t.id),
          style: {
            ...iconBtn,
            width: 46,
            height: 34,
            borderRadius: "var(--radius-md)",
            background: "var(--grad-civic)",
            boxShadow: "var(--shadow-brand)"
          }
        }, /*#__PURE__*/React.createElement(Icon, {
          name: "plus",
          size: 22,
          color: "#fff",
          stroke: 2.25
        }));
      }
      const on = active === t.id;
      return /*#__PURE__*/React.createElement("button", {
        key: t.id,
        "aria-label": t.id,
        onClick: () => onChange(t.id),
        style: iconBtn
      }, /*#__PURE__*/React.createElement(Icon, {
        name: t.icon,
        size: 26,
        stroke: on ? 2.1 : 1.75,
        fill: on ? "var(--text-strong)" : "none",
        color: on ? "var(--text-strong)" : "var(--text-subtle)"
      }));
    }));
  }
  const iconBtn = {
    appearance: "none",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    width: 40,
    height: 40,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0
  };
  const dot = {
    position: "absolute",
    top: -1,
    right: -1,
    width: 9,
    height: 9,
    borderRadius: "50%",
    background: "var(--brand)",
    border: "2px solid var(--surface-page)"
  };
  window.CivvyChrome = {
    TopBar,
    TabBar,
    STATUS_INSET,
    TABBAR_H
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/AppChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/ComposeScreen.jsx
try { (() => {
/* Civvy app — Compose screen. Exposed on window.CivvyCompose. */
(function () {
  const {
    Icon
  } = window.CivvyIcons;
  const D = window.CivvyData;
  const CATS = [{
    id: "environment",
    label: "Environment"
  }, {
    id: "economy",
    label: "Economy"
  }, {
    id: "justice",
    label: "Justice"
  }, {
    id: "community",
    label: "Community"
  }, {
    id: "democracy",
    label: "Democracy"
  }];
  function ComposeScreen({
    topInset,
    onClose
  }) {
    const {
      Button,
      Badge,
      Switch
    } = window.CivvyDesignSystem_c7a08a;
    const [cat, setCat] = React.useState("community");
    const [attach, setAttach] = React.useState(true);
    const [text, setText] = React.useState("");
    return /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: topInset,
        paddingBottom: 24
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        top: topInset,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 14px",
        background: "var(--surface-page)",
        borderBottom: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("button", {
      "aria-label": "Close",
      onClick: onClose,
      style: plain
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "close",
      size: 24,
      color: "var(--text-strong)"
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-h3)",
        fontSize: 17
      }
    }, "New impact post"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "gradient",
      pill: true
    }, "Share")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        aspectRatio: "4 / 3",
        borderRadius: "var(--radius-lg)",
        border: "2px dashed var(--border-default)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        color: "var(--text-subtle)",
        background: "var(--surface-card)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "image",
      size: 36,
      color: "var(--slate-400)"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-label)",
        color: "var(--text-muted)"
      }
    }, "Add a photo or short video")), /*#__PURE__*/React.createElement("textarea", {
      value: text,
      onChange: e => setText(e.target.value),
      placeholder: "What changed? What can people do about it?",
      style: {
        width: "100%",
        minHeight: 92,
        resize: "none",
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-md)",
        padding: 12,
        font: "var(--type-body)",
        fontSize: 15,
        color: "var(--text-strong)",
        background: "var(--surface-card)",
        boxSizing: "border-box"
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "civvy-eyebrow",
      style: {
        marginBottom: 10
      }
    }, "Impact area"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        flexWrap: "wrap"
      }
    }, CATS.map(c => /*#__PURE__*/React.createElement("button", {
      key: c.id,
      onClick: () => setCat(c.id),
      style: plain
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: cat === c.id ? "solid" : "outline",
      category: cat === c.id ? c.id : undefined
    }, c.label))))), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: "1px solid var(--border-subtle)",
        paddingTop: 16,
        display: "flex",
        flexDirection: "column",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-label)",
        color: "var(--text-strong)"
      }
    }, "Attach a civic action"), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-body-sm)",
        fontSize: 13,
        color: "var(--text-subtle)",
        marginTop: 2
      }
    }, "Let people do something, not just like it.")), /*#__PURE__*/React.createElement(Switch, {
      checked: attach,
      onChange: e => setAttach(e.target.checked)
    })), attach && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        flexWrap: "wrap"
      }
    }, [["target", "Pledge"], ["handshake", "Match hours"], ["flag", "Vote"]].map(([ic, lb], i) => /*#__PURE__*/React.createElement("div", {
      key: lb,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 7,
        padding: "8px 12px",
        borderRadius: "var(--radius-md)",
        border: "1px solid " + (i === 0 ? "var(--border-brand)" : "var(--border-default)"),
        background: i === 0 ? "var(--brand-soft)" : "var(--surface-card)",
        font: "var(--type-label)",
        color: i === 0 ? "var(--brand-strong)" : "var(--text-muted)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 16,
      color: "currentColor"
    }), " ", lb))))));
  }
  const plain = {
    appearance: "none",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 0,
    display: "inline-flex"
  };
  window.CivvyCompose = {
    ComposeScreen
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/ComposeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/ExploreScreen.jsx
try { (() => {
/* Civvy app — Explore screen. Exposed on window.CivvyExplore. */
(function () {
  const {
    Icon
  } = window.CivvyIcons;
  const D = window.CivvyData;
  function ExploreScreen({
    topInset
  }) {
    const {
      Input,
      Badge
    } = window.CivvyDesignSystem_c7a08a;
    const grid = D.profile.grid.concat(D.profile.grid).slice(0, 9);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: topInset
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "12px 14px",
        position: "sticky",
        top: topInset,
        zIndex: 10,
        background: "var(--surface-page)"
      }
    }, /*#__PURE__*/React.createElement(Input, {
      placeholder: "Search issues, people, places",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "search",
        size: 17,
        color: "var(--text-subtle)"
      })
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "2px 14px 8px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "civvy-eyebrow",
      style: {
        marginBottom: 10
      }
    }, "Browse by impact"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10
      }
    }, D.topics.map(t => /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        position: "relative",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        height: 76,
        border: "1px solid var(--border-subtle)",
        background: "var(--surface-card)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: 5,
        background: `var(--cat-${t.category})`
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-h3)",
        fontSize: 17,
        color: "var(--text-strong)"
      }
    }, t.label), /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-mono)",
        fontSize: 11,
        color: "var(--text-subtle)",
        marginTop: 3
      }
    }, t.posts, " posts"))))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "10px 14px 6px",
        display: "flex",
        gap: 8,
        overflowX: "auto"
      }
    }, ["Trending", "Near me", "This week", "Verified orgs"].map((c, i) => /*#__PURE__*/React.createElement(Badge, {
      key: c,
      variant: i === 0 ? "solid" : "outline",
      category: i === 0 ? "community" : undefined
    }, c))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 2,
        padding: "4px 0 0"
      }
    }, grid.map((src, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: "relative",
        aspectRatio: "1 / 1",
        background: "var(--slate-100)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: src,
      alt: "",
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover"
      }
    })))));
  }
  window.CivvyExplore = {
    ExploreScreen
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/ExploreScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/FeedScreen.jsx
try { (() => {
/* Civvy app — Feed screen. Exposed on window.CivvyFeed. */
(function () {
  const D = window.CivvyData;
  const {
    PostCard
  } = window.CivvyPostCard;
  function StoryRail() {
    const {
      Avatar
    } = window.CivvyDesignSystem_c7a08a;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 16,
        padding: "12px 14px",
        overflowX: "auto",
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--surface-card)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: "River Solis",
      size: "lg",
      ring: "quiet"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        right: -2,
        bottom: -2,
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: "var(--brand)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "2px solid var(--surface-card)",
        fontSize: 16,
        lineHeight: 1
      }
    }, "+")), /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-body-sm)",
        fontSize: 12,
        color: "var(--text-muted)"
      }
    }, "Your post")), D.stories.map(s => {
      const u = D.users[s.user];
      return /*#__PURE__*/React.createElement("div", {
        key: s.user,
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          flex: "none",
          width: 64
        }
      }, /*#__PURE__*/React.createElement(Avatar, {
        name: u.name,
        size: "lg",
        ring: s.live ? "brand" : "quiet",
        verified: u.verified
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          font: "var(--type-body-sm)",
          fontSize: 12,
          color: "var(--text-muted)",
          maxWidth: 64,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      }, u.name.split(" ")[0]));
    }));
  }
  function FeedScreen() {
    const {
      Tabs
    } = window.CivvyDesignSystem_c7a08a;
    const [feed, setFeed] = React.useState("foryou");
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--surface-card)",
        padding: "8px 14px 0",
        borderBottom: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement(Tabs, {
      variant: "underline",
      value: feed,
      onChange: setFeed,
      items: [{
        id: "foryou",
        label: "For You"
      }, {
        id: "following",
        label: "Following"
      }, {
        id: "local",
        label: "Local"
      }]
    })), /*#__PURE__*/React.createElement(StoryRail, null), D.posts.map(p => /*#__PURE__*/React.createElement(PostCard, {
      key: p.id,
      post: p
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        padding: "22px 0 28px",
        font: "var(--type-body-sm)",
        color: "var(--text-subtle)"
      }
    }, "You're all caught up \xB7 scroll with purpose"));
  }
  window.CivvyFeed = {
    FeedScreen
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/FeedScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/Icons.jsx
try { (() => {
/* Civvy app — icon set (Lucide-style geometry, 1.75 stroke).
   Exposed on window.CivvyIcons. */
(function () {
  const PATHS = {
    home: "M3 9.8 12 2.5l9 7.3V20a1.5 1.5 0 0 1-1.5 1.5H15V14H9v7.5H4.5A1.5 1.5 0 0 1 3 20Z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
    plusSquare: "M3.5 6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18ZM12 8v8M8 12h8",
    compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM16.2 7.8l-2.4 6 -6 2.4 2.4-6 6-2.4Z",
    user: "M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    heart: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z",
    comment: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8Z",
    share: "M22 2 11 13M22 2 15 22l-4-9-9-4 20-7Z",
    bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z",
    back: "M15 18l-6-6 6-6",
    chevronRight: "M9 18l6-6-6-6",
    chevronDown: "M6 9l6 6 6-6",
    close: "M18 6 6 18M6 6l12 12",
    check: "M20 6 9 17l-5-5",
    mapPin: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    bell: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
    image: "M3.5 6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18ZM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M20 15l-5-5L6 19",
    megaphone: "M3 11l16-5v12L3 14ZM11.5 16.8a3 3 0 1 1-5.7-1.6",
    plus: "M12 5v14M5 12h14",
    grid: "M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM13.5 13.5h7v7h-7zM3.5 13.5h7v7h-7z",
    sparkle: "M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4Z",
    send: "M22 2 11 13M22 2 15 22l-4-9-9-4Z",
    target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    handshake: "M11 17l-2 2a1.4 1.4 0 0 1-2-2l2-2M14 16l2 2a1.4 1.4 0 0 0 2-2l-4-4M18 14V9l-4-4-3 3 5 5M6 14l5-5",
    flag: "M4 22V4M4 4c2-1.5 4-1.5 7 0s5 1.5 7 0v9c-2 1.5-4 1.5-7 0s-5-1.5-7 0"
  };
  function Icon({
    name,
    size = 24,
    stroke = 1.75,
    fill = "none",
    color = "currentColor",
    style
  }) {
    const d = PATHS[name];
    if (name === "more") {
      return React.createElement("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: color,
        style
      }, React.createElement("circle", {
        cx: 5,
        cy: 12,
        r: 1.6
      }), React.createElement("circle", {
        cx: 12,
        cy: 12,
        r: 1.6
      }), React.createElement("circle", {
        cx: 19,
        cy: 12,
        r: 1.6
      }));
    }
    return React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: fill,
      stroke: color,
      strokeWidth: stroke,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style
    }, React.createElement("path", {
      d
    }));
  }
  window.CivvyIcons = {
    Icon,
    PATHS
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/Icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/PostCard.jsx
try { (() => {
/* Civvy app — PostCard (feed unit). Exposed on window.CivvyPostCard. */
(function () {
  const {
    Icon
  } = window.CivvyIcons;
  const D = window.CivvyData;
  const CAT_LABEL = {
    environment: "Environment",
    economy: "Economy",
    justice: "Justice",
    community: "Community",
    democracy: "Democracy"
  };
  function fmt(n) {
    return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "K" : "" + n;
  }
  function ActionBlock({
    action,
    onAct,
    acted
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        margin: "12px 14px 0",
        padding: 14,
        borderRadius: "var(--radius-md)",
        background: "var(--surface-sunken)",
        border: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-mono)",
        fontSize: 12,
        color: "var(--text-muted)"
      }
    }, action.stat)), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 7,
        borderRadius: 99,
        background: "var(--neutral-200)",
        marginTop: 10,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: action.pct + "%",
        height: "100%",
        borderRadius: 99,
        background: "var(--grad-civic)"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      action: action,
      onAct: onAct,
      acted: acted
    })));
  }
  function Btn({
    action,
    onAct,
    acted
  }) {
    const {
      Button
    } = window.CivvyDesignSystem_c7a08a;
    return /*#__PURE__*/React.createElement(Button, {
      variant: acted ? "secondary" : "gradient",
      pill: true,
      fullWidth: true,
      onClick: onAct,
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: acted ? "check" : action.icon,
        size: 17,
        color: "currentColor",
        stroke: 2
      })
    }, acted ? "Counted — thank you" : action.label);
  }
  function PostCard({
    post
  }) {
    const {
      Avatar,
      Badge
    } = window.CivvyDesignSystem_c7a08a;
    const u = D.users[post.user];
    const [liked, setLiked] = React.useState(false);
    const [saved, setSaved] = React.useState(false);
    const [acted, setActed] = React.useState(false);
    const likeN = post.likes + (liked ? 1 : 0);
    return /*#__PURE__*/React.createElement("article", {
      style: {
        background: "var(--surface-card)",
        borderBottom: "1px solid var(--border-subtle)",
        paddingBottom: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "11px 12px"
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: u.name,
      size: "sm",
      ring: "brand",
      verified: u.verified
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-label)",
        color: "var(--text-strong)"
      }
    }, u.handle)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 4,
        font: "var(--type-body-sm)",
        fontSize: 12,
        color: "var(--text-subtle)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mapPin",
      size: 12,
      color: "var(--text-subtle)"
    }), u.loc)), /*#__PURE__*/React.createElement(Badge, {
      category: post.category
    }, CAT_LABEL[post.category]), /*#__PURE__*/React.createElement("button", {
      "aria-label": "More",
      style: plainBtn
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "more",
      size: 20,
      color: "var(--text-muted)"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        aspectRatio: "1 / 1",
        background: "var(--slate-100)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: post.image,
      alt: "",
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 2,
        padding: "8px 8px 0"
      }
    }, /*#__PURE__*/React.createElement(IconBtn, {
      label: "Like",
      active: liked,
      onClick: () => setLiked(v => !v)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "heart",
      size: 26,
      fill: liked ? "var(--brand)" : "none",
      color: liked ? "var(--brand)" : "var(--text-strong)"
    })), /*#__PURE__*/React.createElement(IconBtn, {
      label: "Comment"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "comment",
      size: 25,
      color: "var(--text-strong)"
    })), /*#__PURE__*/React.createElement(IconBtn, {
      label: "Share"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "share",
      size: 24,
      color: "var(--text-strong)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement(IconBtn, {
      label: "Save",
      active: saved,
      onClick: () => setSaved(v => !v)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "bookmark",
      size: 25,
      fill: saved ? "var(--text-strong)" : "none",
      color: "var(--text-strong)"
    }))), post.action && /*#__PURE__*/React.createElement(ActionBlock, {
      action: post.action,
      onAct: () => setActed(true),
      acted: acted
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "10px 14px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-label)",
        color: "var(--text-strong)"
      }
    }, fmt(likeN), " resonated"), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "var(--type-body)",
        fontSize: 14,
        color: "var(--text-body)",
        marginTop: 6,
        textWrap: "pretty"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: "var(--text-strong)"
      }
    }, u.handle), " ", post.caption), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: 6,
        flexWrap: "wrap"
      }
    }, post.tags.map(t => /*#__PURE__*/React.createElement("span", {
      key: t,
      style: {
        font: "var(--type-label)",
        color: "var(--text-link)"
      }
    }, t))), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-body-sm)",
        fontSize: 13,
        color: "var(--text-subtle)",
        marginTop: 8
      }
    }, "View all ", post.comments, " comments \xB7 ", post.time)));
  }
  function IconBtn({
    label,
    active,
    onClick,
    children
  }) {
    return /*#__PURE__*/React.createElement("button", {
      "aria-label": label,
      onClick: onClick,
      style: {
        ...plainBtn,
        width: 42,
        height: 42,
        borderRadius: 10
      }
    }, children);
  }
  const plainBtn = {
    appearance: "none",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0
  };
  window.CivvyPostCard = {
    PostCard
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/PostCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/ProfileScreen.jsx
try { (() => {
/* Civvy app — Profile screen. Exposed on window.CivvyProfile. */
(function () {
  const {
    Icon
  } = window.CivvyIcons;
  const D = window.CivvyData;
  function ProfileScreen({
    topInset
  }) {
    const {
      Avatar,
      Button,
      Badge,
      Tabs
    } = window.CivvyDesignSystem_c7a08a;
    const p = D.profile;
    const u = D.users[p.user];
    const [tab, setTab] = React.useState("grid");
    return /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: topInset,
        paddingBottom: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "16px 16px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 18
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: u.name,
      size: "xl",
      ring: "brand",
      verified: u.verified
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        justifyContent: "space-around"
      }
    }, [[p.stats.posts, "Posts"], [p.stats.allies, "Allies"], [p.stats.actions, "Actions"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--weight-bold) 20px/1 var(--font-display)",
        color: "var(--text-strong)"
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-body-sm)",
        fontSize: 12,
        color: "var(--text-muted)",
        marginTop: 4
      }
    }, l))))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-h3)",
        fontSize: 18,
        color: "var(--text-strong)"
      }
    }, u.name), /*#__PURE__*/React.createElement(Badge, {
      variant: "neutral",
      dot: true
    }, "Watershed lead")), /*#__PURE__*/React.createElement("p", {
      style: {
        font: "var(--type-body)",
        fontSize: 14,
        color: "var(--text-body)",
        marginTop: 6,
        textWrap: "pretty"
      }
    }, p.bio)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: 14
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "gradient",
      pill: true,
      fullWidth: true
    }, "Ally up"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      pill: true,
      fullWidth: true
    }, "Message")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 16,
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 8
      }
    }, p.impact.map(m => /*#__PURE__*/React.createElement("div", {
      key: m.label,
      style: {
        padding: 12,
        borderRadius: "var(--radius-md)",
        background: "var(--surface-sunken)",
        border: "1px solid var(--border-subtle)",
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.icon,
      size: 18,
      color: "var(--brand)",
      style: {
        margin: "0 auto"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--weight-semibold) 17px/1 var(--font-mono)",
        color: "var(--text-strong)",
        marginTop: 8
      }
    }, m.value), /*#__PURE__*/React.createElement("div", {
      style: {
        font: "var(--type-body-sm)",
        fontSize: 11,
        color: "var(--text-subtle)",
        marginTop: 4,
        lineHeight: 1.3
      }
    }, m.label))))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18,
        padding: "0 16px"
      }
    }, /*#__PURE__*/React.createElement(Tabs, {
      variant: "segmented",
      value: tab,
      onChange: setTab,
      items: [{
        id: "grid",
        label: "Posts"
      }, {
        id: "actions",
        label: "Actions"
      }, {
        id: "saved",
        label: "Saved"
      }]
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 2,
        marginTop: 12
      }
    }, p.grid.map((src, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: "relative",
        aspectRatio: "1 / 1",
        background: "var(--slate-100)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: src,
      alt: "",
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover"
      }
    })))));
  }
  window.CivvyProfile = {
    ProfileScreen
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/ProfileScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/data.jsx
try { (() => {
/* Civvy app — sample civic content. Exposed on window.CivvyData. */
(function () {
  const img = (seed, s = 800) => `https://picsum.photos/seed/${seed}/${s}/${s}`;
  const users = {
    river: {
      name: "River Solis",
      handle: "river.solis",
      verified: false,
      kind: "person",
      loc: "Cedar Falls, IA"
    },
    oakland: {
      name: "Oakland Food Bank",
      handle: "oaklandfb",
      verified: "org",
      kind: "org",
      loc: "Oakland, CA"
    },
    maya: {
      name: "Maya Okonkwo",
      handle: "maya.organizes",
      verified: true,
      kind: "person",
      loc: "Detroit, MI"
    },
    city: {
      name: "City of Cedar Falls",
      handle: "cedarfalls.gov",
      verified: "org",
      kind: "org",
      loc: "Cedar Falls, IA"
    },
    devi: {
      name: "Devi Raman",
      handle: "devi.builds",
      verified: false,
      kind: "person",
      loc: "Austin, TX"
    }
  };
  const posts = [{
    id: "p1",
    user: "river",
    category: "community",
    time: "2h",
    image: img("civvy-planting"),
    likes: 1284,
    comments: 96,
    action: {
      type: "match",
      label: "Match an hour",
      icon: "handshake",
      stat: "612 / 1,000 hours matched",
      pct: 61
    },
    caption: "We planted 240 native saplings along Cedar Creek this weekend. The city is matching every volunteer hour with a dollar toward the watershed fund.",
    tags: ["#WatershedFund", "#CedarCreek"]
  }, {
    id: "p2",
    user: "oakland",
    category: "economy",
    time: "5h",
    image: img("civvy-foodbank"),
    likes: 3420,
    comments: 211,
    action: {
      type: "pledge",
      label: "Pledge a meal",
      icon: "target",
      stat: "$48,210 of $75,000 pledged",
      pct: 64
    },
    caption: "School's out, but hunger isn't. Help us close the summer meal gap for 4,000 kids across the East Bay. Every $2 puts a hot meal on a table.",
    tags: ["#SummerMealGap"]
  }, {
    id: "p3",
    user: "maya",
    category: "justice",
    time: "8h",
    image: img("civvy-tenants"),
    likes: 8915,
    comments: 540,
    action: null,
    caption: "Our tenants' union just won a 12-month rent freeze across 14 buildings. We knocked on every door twice. Here's the playbook we used — save it and share it with your block.",
    tags: ["#TenantPower", "#Organizing"]
  }, {
    id: "p4",
    user: "city",
    category: "democracy",
    time: "1d",
    image: img("civvy-budget"),
    likes: 642,
    comments: 88,
    action: {
      type: "vote",
      label: "Cast your vote",
      icon: "flag",
      stat: "Voting closes Friday · $2.4M at stake",
      pct: 38
    },
    caption: "Participatory budgeting is live. $2.4M, eleven proposals, one ballot — and it's yours to decide. Parks, transit, or housing? Your vote sets the priority.",
    tags: ["#PeoplesBudget"]
  }];
  const stories = [{
    user: "river",
    live: true
  }, {
    user: "oakland",
    live: true
  }, {
    user: "maya",
    live: false
  }, {
    user: "city",
    live: true
  }, {
    user: "devi",
    live: false
  }];
  const topics = [{
    id: "env",
    label: "Environment",
    category: "environment",
    posts: "24.1K"
  }, {
    id: "econ",
    label: "Local Economy",
    category: "economy",
    posts: "18.7K"
  }, {
    id: "just",
    label: "Justice",
    category: "justice",
    posts: "31.2K"
  }, {
    id: "demo",
    label: "Democracy",
    category: "democracy",
    posts: "12.9K"
  }];
  const profile = {
    user: "river",
    bio: "Watershed volunteer · I plant things and pull people together. Organizing the Cedar Creek restoration.",
    stats: {
      posts: 148,
      allies: "12.4K",
      actions: 96
    },
    impact: [{
      label: "Hours organized",
      value: "1,204",
      icon: "handshake"
    }, {
      label: "Trees in the ground",
      value: "3,480",
      icon: "flag"
    }, {
      label: "Causes backed",
      value: "27",
      icon: "target"
    }],
    grid: ["civvy-planting", "civvy-creek", "civvy-cleanup", "civvy-rally", "civvy-market", "civvy-garden", "civvy-river", "civvy-volunteers", "civvy-park"].map(s => img(s, 400))
  };
  window.CivvyData = {
    users,
    posts,
    stories,
    topics,
    profile,
    img
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/civvy-app/ios-frame.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports (to window): IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard
//
// Usage — wrap your screen content in <IOSDevice> to get the bezel, status bar
// and home indicator (props: title, dark, keyboard):
//
//   <IOSDevice title="Settings">
//     ...your screen content...
//   </IOSDevice>
//   <IOSDevice dark title="Search" keyboard>…</IOSDevice>
/* END USAGE */

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 48,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 11,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 126,
      height: 37,
      borderRadius: 24,
      background: '#000',
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(IOSStatusBar, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
    title: title,
    dark: dark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: 34,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingBottom: 8,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 139,
      height: 5,
      borderRadius: 100,
      background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
    }
  })));
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/civvy-app/ios-frame.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
