import React from "react";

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

export function Card({
  elevation = "outline",   // "outline" | "raised" | "flat"
  padding = "md",          // "none" | "sm" | "md" | "lg"
  interactive = false,
  as = "div",
  className = "",
  children,
  ...rest
}) {
  useCSS();
  const Tag = as;
  const cls = [
    "cvy-card",
    elevation === "raised" && "cvy-card--raised",
    elevation === "flat" && "cvy-card--flat",
    `cvy-card--pad-${padding}`,
    interactive && "cvy-card--interactive",
    className,
  ].filter(Boolean).join(" ");
  return <Tag className={cls} {...rest}>{children}</Tag>;
}
