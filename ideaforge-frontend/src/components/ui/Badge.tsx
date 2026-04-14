import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from './Button';

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'success' | 'warning' | 'outline';
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
    ({ className, variant = 'default', ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary',
                    {
                        'bg-primary/20 text-primary border border-primary/30': variant === 'default',
                        'bg-success/20 text-success border border-success/30': variant === 'success',
                        'bg-warning/20 text-warning border border-warning/30': variant === 'warning',
                        'text-text-primary border border-border': variant === 'outline',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);

Badge.displayName = 'Badge';

export { Badge };
