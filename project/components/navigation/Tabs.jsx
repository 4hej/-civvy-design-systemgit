import React from "react";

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

export function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = "underline",   // "underline" | "segmented" | "pill"
  className = "",
  ...rest
}) {
  useCSS();
  const [internal, setInternal] = React.useState(defaultValue ?? (items[0] && items[0].id));
  const active = value !== undefined ? value : internal;
  const select = (id) => {
    if (value === undefined) setInternal(id);
    onChange && onChange(id);
  };
  const cls = ["cvy-tabs", `cvy-tabs--${variant}`, className].filter(Boolean).join(" ");
  return (
    <div className={cls} {...rest}>
      <div className="cvy-tabs__list" role="tablist">
        {items.map((it) => (
          <button key={it.id} role="tab" type="button"
                  aria-selected={active === it.id}
                  className="cvy-tab" onClick={() => select(it.id)}>
            {it.icon}
            {it.label}
            {it.count != null && <span className="cvy-tab__count">{it.count}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
