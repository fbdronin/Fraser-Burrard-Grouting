import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Field label rendered above the input. */
  label?: React.ReactNode;
  /** Helper text below the field. */
  hint?: React.ReactNode;
  /** Error message (overrides hint, turns the field red). */
  error?: React.ReactNode;
  /** Show a required asterisk. @default false */
  required?: boolean;
  /** Leading icon node inside the field. */
  icon?: React.ReactNode;
}

/**
 * Labelled single-line text field for contact and quote-request forms.
 * 1.5px steel border, blue focus ring; red state when `error` is set.
 */
export function Input(props: InputProps): JSX.Element;
