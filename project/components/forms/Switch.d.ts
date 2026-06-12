import * as React from "react";

/**
 * Toggle switch for binary settings (notifications, private account, follow
 * topic). Track turns terracotta when on; thumb eases with a gentle spring.
 */
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Optional trailing label. */
  label?: string;
  disabled?: boolean;
}

export function Switch(props: SwitchProps): JSX.Element;
