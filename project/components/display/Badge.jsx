import React from "react";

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

export function Badge({
  variant = "soft",       // "soft" | "solid" | "outline" | "neutral"
  category,                // environment | economy | justice | community | democracy
  dot = false,
  icon = null,
  className = "",
  children,
  ...rest
}) {
  useCSS();
  const cls = [
    "cvy-badge",
    variant !== "neutral" && `cvy-badge--${variant}`,
    className,
  ].filter(Boolean).join(" ");
  return (
    <span className={cls} data-cat={category || undefined} {...rest}>
      {dot && <span className="cvy-badge__dot" />}
      {icon}
      {children}
    </span>
  );
}
