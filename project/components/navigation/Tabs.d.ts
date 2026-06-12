import * as React from "react";

export interface TabItem {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  /** Optional trailing count (mono). */
  count?: number;
}

/**
 * Horizontal tab switcher. `underline` for primary feed switching
 * (For You / Following / Local), `segmented` for compact filters,
 * `pill` for chip-style topic sets. Controlled or uncontrolled.
 */
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: TabItem[];
  /** Controlled selected id. */
  value?: string;
  /** Uncontrolled initial id. */
  defaultValue?: string;
  onChange?: (id: string) => void;
  variant?: "underline" | "segmented" | "pill";
}

export function Tabs(props: TabsProps): JSX.Element;
