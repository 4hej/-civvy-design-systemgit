import React from "react";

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

export function Input({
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
  const boxCls = [
    "cvy-input",
    `cvy-input--${size}`,
    invalid && "cvy-input--invalid",
    disabled && "cvy-input--disabled",
    className,
  ].filter(Boolean).join(" ");
  return (
    <div className="cvy-field">
      {label && (
        <label className="cvy-field__label" htmlFor={fid}>
          {label}{required && <span className="cvy-field__req">*</span>}
        </label>
      )}
      <div className={boxCls}>
        {iconLeft && <span className="cvy-input__icon">{iconLeft}</span>}
        <input id={fid} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
        {iconRight && <span className="cvy-input__icon">{iconRight}</span>}
      </div>
      {invalid && errorText
        ? <span className="cvy-field__help cvy-field__help--error">{errorText}</span>
        : helpText && <span className="cvy-field__help">{helpText}</span>}
    </div>
  );
}
