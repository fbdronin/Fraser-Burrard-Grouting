import * as React from 'react';

export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show the leading "//" schematic tick. @default true */
  tick?: boolean;
  /** Text color (defaults to deep amber). */
  color?: string;
  children?: React.ReactNode;
}

/**
 * Mono uppercase kicker placed above section headings — the schematic-label
 * motif of the brand. Use once per section, immediately above the H2/H3.
 */
export function Eyebrow(props: EyebrowProps): JSX.Element;
