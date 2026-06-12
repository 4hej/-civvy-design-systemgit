import * as React from "react";

/**
 * User / organization avatar. Falls back to gradient initials when no image.
 * Optional gradient "ring" marks fresh civic activity (story-style); the
 * verify badge marks verified people (slate) or organizations (amber).
 */
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  /** Used to derive fallback initials. */
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Gradient halo. "brand" = active, "quiet" = seen/neutral. */
  ring?: "none" | "brand" | "quiet";
  /** true = verified person (slate check), "org" = organization (amber check). */
  verified?: boolean | "org";
}

export function Avatar(props: AvatarProps): JSX.Element;
