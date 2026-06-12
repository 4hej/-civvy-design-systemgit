import React from "react";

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

export function Button({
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
  const cls = [
    "cvy-btn",
    `cvy-btn--${size}`,
    variant !== "primary" && `cvy-btn--${variant}`,
    pill && "cvy-btn--pill",
    fullWidth && "cvy-btn--full",
    className,
  ].filter(Boolean).join(" ");

  return (
    <Tag className={cls} disabled={Tag === "button" ? disabled : undefined}
         aria-disabled={disabled || undefined} {...rest}>
      {iconLeft && <span className="cvy-btn__icon">{iconLeft}</span>}
      {children}
      {iconRight && <span className="cvy-btn__icon">{iconRight}</span>}
    </Tag>
  );
}
