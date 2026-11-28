import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tab = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export function Tabs({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={cn('flex items-center gap-1 border-b border-border', className)}
    >
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={cn(
              'relative -mb-px flex items-center gap-2 px-3 py-2.5 text-[13px] font-medium transition-colors',
              active
                ? 'text-text'
                : 'text-muted hover:text-secondary',
            )}
          >
            {t.icon}
            {t.label}
            <span
              className={cn(
                'absolute inset-x-0 -bottom-px h-px transition-colors',
                active ? 'bg-text' : 'bg-transparent',
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
