import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

type TooltipContextValue = { content: ReactNode; id: string };
const TooltipContext = createContext<TooltipContextValue | null>(null);

/**
 * Minimal tooltip — appears on hover/focus after a short delay.
 * Positioned relative to the trigger via a portal + measured rect.
 */
export function Tooltip({
  content,
  children,
  side = 'right',
}: {
  content: ReactNode;
  children: ReactNode;
  side?: 'right' | 'top' | 'bottom' | 'left';
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const id = useId();
  const timer = useRef<number | null>(null);
  const triggerRef = useRef<HTMLSpanElement | null>(null);

  const show = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const el = triggerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const gap = 8;
      let x = r.right + gap;
      let y = r.top + r.height / 2;
      if (side === 'top') {
        x = r.left + r.width / 2;
        y = r.top - gap;
      } else if (side === 'bottom') {
        x = r.left + r.width / 2;
        y = r.bottom + gap;
      } else if (side === 'left') {
        x = r.left - gap;
        y = r.top + r.height / 2;
      }
      setCoords({ x, y });
      setOpen(true);
    }, 250);
  };

  const hide = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpen(false);
  };

  return (
    <TooltipContext.Provider value={{ content, id }}>
      <span
        ref={triggerRef}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        className="inline-flex"
      >
        {children}
      </span>
      {open &&
        coords &&
        createPortal(
          <div
            role="tooltip"
            id={id}
            className="pointer-events-none fixed z-[100] -translate-y-1/2 rounded-md border border-border bg-elevated px-2 py-1 text-xs text-secondary shadow-lg"
            style={{
              left:
                side === 'right'
                  ? coords.x
                  : side === 'left'
                    ? coords.x
                    : coords.x,
              top: coords.y,
              transform:
                side === 'top'
                  ? 'translate(-50%, -100%)'
                  : side === 'bottom'
                    ? 'translate(-50%, 0)'
                    : side === 'left'
                      ? 'translate(-100%, -50%)'
                      : 'translate(0, -50%)',
            }}
          >
            {content}
          </div>,
          document.body,
        )}
    </TooltipContext.Provider>
  );
}

export function useTooltip() {
  const ctx = useContext(TooltipContext);
  return ctx;
}
