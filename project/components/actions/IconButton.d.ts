import * as React from "react";

/**
 * Square/round icon-only button for feed actions (like, comment, share, save)
 * and toolbar controls. Pair with a Lucide icon as its child.
 */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  /** Filled neutral background instead of transparent. */
  solid?: boolean;
  /** Circular instead of rounded-square. */
  round?: boolean;
  /** Brand-tinted active/toggled state (e.g. liked). */
  active?: boolean;
  /** Accessible label (also used as title). */
  label: string;
  /** Icon node, typically an inline SVG. */
  children: React.ReactNode;
}

export function IconButton(props: IconButtonProps): JSX.Element;
