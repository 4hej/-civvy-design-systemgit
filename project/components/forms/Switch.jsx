import React from "react";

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

export function Switch({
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
  return (
    <label className={cls}>
      <input type="checkbox" role="switch" checked={checked} defaultChecked={defaultChecked}
             onChange={onChange} disabled={disabled} {...rest} />
      <span className="cvy-switch__track"><span className="cvy-switch__thumb" /></span>
      {label && <span className="cvy-switch__label">{label}</span>}
    </label>
  );
}
