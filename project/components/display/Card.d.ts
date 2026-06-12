import * as React from "react";

/**
 * Surface container for grouped content — feed posts, profile blocks, civic
 * action cards. Bordered by default; `raised` adds a soft shadow.
 */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  elevation?: "outline" | "raised" | "flat";
  padding?: "none" | "sm" | "md" | "lg";
  /** Lift + deepen shadow on hover. */
  interactive?: boolean;
  as?: "div" | "article" | "section" | "a";
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
