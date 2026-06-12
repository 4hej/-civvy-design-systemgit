import React from "react";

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

export function IconButton({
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
  const cls = [
    "cvy-iconbtn",
    `cvy-iconbtn--${size}`,
    solid && "cvy-iconbtn--solid",
    round && "cvy-iconbtn--round",
    active && "cvy-iconbtn--active",
    className,
  ].filter(Boolean).join(" ");
  return (
    <button className={cls} aria-label={label} title={label} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
