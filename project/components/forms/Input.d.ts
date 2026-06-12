import * as React from "react";

/**
 * Civvy text field with optional label, leading/trailing icon, help text and
 * error state. Wraps a native input — pass any input attribute through.
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  size?: "sm" | "md" | "lg";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  invalid?: boolean;
  required?: boolean;
  /** Hint shown below the field when valid. */
  helpText?: string;
  /** Message shown below the field when `invalid`. */
  errorText?: string;
}

export function Input(props: InputProps): JSX.Element;
