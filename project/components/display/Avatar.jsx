import React from "react";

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

export function Avatar({
  src,
  alt = "",
  name = "",
  size = "md",
  ring = "none",          // "none" | "brand" | "quiet"
  verified = false,       // false | true | "org"
  className = "",
  ...rest
}) {
  useCSS();
  const initials = name
    ? name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("")
    : (alt ? alt[0] : "?");
  const cls = [
    "cvy-avatar",
    `cvy-avatar--${size}`,
    ring !== "none" && "cvy-avatar--ring",
    ring === "quiet" && "cvy-avatar--quiet",
    className,
  ].filter(Boolean).join(" ");
  return (
    <span className={cls} {...rest}>
      {src
        ? <img className="cvy-avatar__img" src={src} alt={alt} />
        : <span className="cvy-avatar__fallback">{initials}</span>}
      {verified && (
        <span className={"cvy-avatar__verify" + (verified === "org" ? " cvy-avatar__verify--org" : "")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d={check} /></svg>
        </span>
      )}
    </span>
  );
}
