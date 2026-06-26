import * as React from 'react';

/**
 * Props for the Fraser Burrard Grouting Button.
 * @startingPoint section="Core" subtitle="Industrial action button — 5 variants, 3 sizes" viewport="700x180"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';
  /** Control height. @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Icon node rendered before the label (e.g. a Lucide <i> or SVG). */
  icon?: React.ReactNode;
  /** Place the icon after the label instead of before. @default false */
  iconRight?: boolean;
  /** Stretch to fill the container width. @default false */
  fullWidth?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}

/**
 * The primary call-to-action control for Fraser Burrard Grouting.
 * Square-cornered, uppercase Barlow Condensed label; "accent" uses safety yellow.
 */
export function Button(props: ButtonProps): JSX.Element;
