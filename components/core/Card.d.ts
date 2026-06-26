import * as React from 'react';

/**
 * Props for the structural Card surface.
 * @startingPoint section="Core" subtitle="Surface card with eyebrow, title, accent bar" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Mono eyebrow label rendered above the title. */
  eyebrow?: React.ReactNode;
  /** Display title (Barlow Condensed, uppercase). */
  title?: React.ReactNode;
  /** Yellow accent bar position. @default "none" */
  accentBar?: 'none' | 'top' | 'left';
  /** Drop shadow depth. @default "sm" */
  elevation?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
  /** Inner padding. @default "md" */
  padding?: 'sm' | 'md' | 'lg';
  /** Lift + deepen shadow on hover. @default false */
  interactive?: boolean;
  /** Footer slot, divided by a hairline rule. */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Structural content surface — service summaries, project cards, stat panels.
 * White on a steel page; tight 6px radius. Use the yellow accentBar sparingly
 * to flag the lead card in a group.
 */
export function Card(props: CardProps): JSX.Element;
