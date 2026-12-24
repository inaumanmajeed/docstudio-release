import type { JSX } from 'react';
import type { Severity } from '../../core/index.js';
import type { PreviewState } from '../expression-preview.js';
export type BadgeProps = {
    readonly variant: 'numeric';
    readonly count: number;
    readonly label: string;
} | {
    readonly variant: 'status';
    readonly label: string;
    readonly tone?: 'neutral' | 'primary';
} | {
    readonly variant: 'binding';
    readonly path: string;
} | {
    readonly variant: 'diagnostic';
    readonly severity: Severity;
    readonly label: string;
} | {
    readonly variant: 'preview';
    readonly state: PreviewState;
    readonly label: string;
} | {
    readonly variant: 'dot';
    readonly label: string;
};
export declare function Badge(props: BadgeProps): JSX.Element;
