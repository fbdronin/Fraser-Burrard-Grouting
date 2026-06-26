import * as React from 'react';

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The metric itself (e.g. "762mm", "24/7", "55+"). */
  value: React.ReactNode;
  /** Uppercase mono caption under the value. */
  label: React.ReactNode;
  /** Optional descriptive line below the label. */
  sublabel?: React.ReactNode;
  /** Text alignment. @default "left" */
  align?: 'left' | 'center' | 'right';
  /** Light text for placement on navy fills. @default false */
  inverse?: boolean;
  /** Render the value in safety yellow. @default false */
  accent?: boolean;
}

/**
 * A single proof-point metric in IBM Plex Mono — used in spec strips,
 * hero stat bars, and "why us" panels. Set `inverse` on dark backgrounds.
 */
export function Stat(props: StatProps): JSX.Element;
