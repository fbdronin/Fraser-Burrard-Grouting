import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Semantic color. @default "neutral" */
  status?: 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
  /** Fill style. @default "soft" */
  tone?: 'soft' | 'solid';
  /** @default "md" */
  size?: 'sm' | 'md';
  /** Optional leading icon node. */
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Small mono-cased label for statuses (Certified, 24/7, In progress) and
 * service categories. Soft tone for inline use; solid for high contrast on photos.
 */
export function Badge(props: BadgeProps): JSX.Element;
