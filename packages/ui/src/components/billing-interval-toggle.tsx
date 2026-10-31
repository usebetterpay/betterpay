'use client';

import { cn } from '../lib/cn';
import type { BillingInterval } from '../types/billing-ui';

export interface BillingIntervalToggleProps {
  value: BillingInterval;
  onChange: (interval: BillingInterval) => void;
  className?: string;
  switchLabel?: string;
}

/**
 * Compact segmented control for Monthly / Yearly.
 * Content-sized (never full-bleed). No middle switch — cleaner product pattern.
 */
export function BillingIntervalToggle({
  value,
  onChange,
  className,
}: BillingIntervalToggleProps) {
  return (
    <div
      data-slot="billing-interval-toggle"
      data-interval={value}
      role="group"
      aria-label="Billing period"
      className={cn(
        'inline-flex w-fit shrink-0 items-center rounded-lg bg-muted p-0.5 ring-1 ring-border',
        className,
      )}
    >
      {(
        [
          { id: 'month', label: 'Monthly' },
          { id: 'year', label: 'Yearly' },
        ] as const
      ).map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={cn(
              'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
              active
                ? 'bg-card text-foreground shadow-xs ring-1 ring-border'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
