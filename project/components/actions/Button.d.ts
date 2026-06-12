import * as React from "react";

/**
 * Civvy primary action button. Solid terracotta by default; use `gradient`
 * for hero / commitment moments (Pledge, Join, Sign), `secondary`/`ghost`
 * for lower-emphasis actions.
 */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  /** Visual emphasis. Default "primary". */
  variant?: "primary" | "secondary" | "ghost" | "danger" | "gradient";
  /** Control height. Default "md". */
  size?: "sm" | "md" | "lg";
  /** Fully rounded — use for social affordances (Follow, Join). */
  pill?: boolean;
  /** Stretch to container width. */
  fullWidth?: boolean;
  /** Icon node rendered before the label. */
  iconLeft?: React.ReactNode;
  /** Icon node rendered after the label. */
  iconRight?: React.ReactNode;
  disabled?: boolean;
  /** Render as a different element, e.g. "a". Default "button". */
  as?: "button" | "a";
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
