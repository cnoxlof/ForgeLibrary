import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, ...props }, ref) => {
    if (icon) {
      return (
        <div className="relative flex items-center">
          <span className="pointer-events-none absolute left-3 text-muted">
            {icon}
          </span>
          <input
            ref={ref}
            className={cn(
              'h-9 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-sm text-text placeholder:text-muted transition-colors focus:border-accent-border',
              className,
            )}
            {...props}
          />
        </div>
      );
    }
    return (
      <input
        ref={ref}
        className={cn(
          'h-9 w-full rounded-md border border-border bg-surface px-3 text-sm text-text placeholder:text-muted transition-colors focus:border-accent-border',
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';
