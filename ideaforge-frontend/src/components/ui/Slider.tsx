import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from './Button';

export interface SliderProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    valueLabel?: string;
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
    ({ className, label, valueLabel, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-2 w-full">
                <div className="flex justify-between items-center">
                    {label && (
                        <label className="text-sm font-medium text-text-primary">
                            {label}
                        </label>
                    )}
                    {valueLabel && (
                        <span className="text-sm text-text-secondary font-medium">
                            {valueLabel}
                        </span>
                    )}
                </div>
                <input
                    type="range"
                    ref={ref}
                    className={cn(
                        'w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none focus:ring-2 focus:ring-primary/50',
                        className
                    )}
                    {...props}
                />
            </div>
        );
    }
);

Slider.displayName = 'Slider';
