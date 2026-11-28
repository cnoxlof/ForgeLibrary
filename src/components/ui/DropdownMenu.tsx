import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

type DropdownItem = {
  label: string;
  icon?: ReactNode;
  onSelect?: () => void;
  danger?: boolean;
  disabled?: boolean;
};

export function DropdownMenu({
  trigger,
  items,
  align = 'start',
}: {
  trigger: (props: { open: boolean }) => ReactNode;
  items: DropdownItem[];
  align?: 'start' | 'end';
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        const menu = document.getElementById('dropdown-portal-menu');
        if (menu && !menu.contains(e.target as Node)) setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const openMenu = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setCoords({
      x: align === 'end' ? r.right : r.left,
      y: r.bottom + 6,
    });
    setOpen((o) => !o);
  };

  return (
    <div ref={ref} className="relative inline-flex">
      <div onClick={openMenu}>{trigger({ open })}</div>
      {open &&
        coords &&
        createPortal(
          <div
            id="dropdown-portal-menu"
            role="menu"
            className="fixed z-[150] min-w-[180px] overflow-hidden rounded-md border border-border bg-elevated py-1 shadow-xl"
            style={{
              left: align === 'end' ? undefined : coords.x,
              right: align === 'end' ? window.innerWidth - coords.x : undefined,
              top: coords.y,
            }}
          >
            {items.map((it, i) => (
              <button
                key={i}
                role="menuitem"
                disabled={it.disabled}
                onClick={() => {
                  if (it.disabled) return;
                  it.onSelect?.();
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center gap-2.5 px-3 py-1.5 text-left text-[13px] transition-colors disabled:opacity-40',
                  it.danger
                    ? 'text-error hover:bg-error/10'
                    : 'text-secondary hover:bg-hover hover:text-text',
                )}
              >
                {it.icon && <span className="text-muted">{it.icon}</span>}
                {it.label}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}
