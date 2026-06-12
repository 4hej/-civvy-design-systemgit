import * as React from "react";

/**
 * Compact pill label. Primary use is tagging content by civic `category`
 * (environment, economy, justice, community, democracy); also serves as a
 * generic status/count chip.
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** soft = tinted (default), solid = filled, outline = bordered, neutral = gray. */
  variant?: "soft" | "solid" | "outline" | "neutral";
  /** Applies an impact-category hue. */
  category?: "environment" | "economy" | "justice" | "community" | "democracy";
  /** Leading status dot. */
  dot?: boolean;
  /** Leading icon node. */
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
