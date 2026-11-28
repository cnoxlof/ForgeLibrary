import { NavLink } from 'react-router-dom';
import {
  Library,
  Download,
  Boxes,
  FolderTree,
  Settings,
  Hammer,
} from 'lucide-react';
import { Tooltip } from '@/components/ui/Tooltip';
import { cn } from '@/lib/utils';

type NavItem = {
  to: string;
  label: string;
  icon: React.ReactNode;
};

const items: NavItem[] = [
  { to: '/', label: 'Library', icon: <Library size={18} /> },
  { to: '/downloads', label: 'Downloads', icon: <Download size={18} /> },
  { to: '/runners', label: 'Runners', icon: <Boxes size={18} /> },
  { to: '/prefixes', label: 'Prefixes', icon: <FolderTree size={18} /> },
  { to: '/settings', label: 'Settings', icon: <Settings size={18} /> },
];

export function Sidebar() {
  return (
    <aside className="flex w-14 shrink-0 flex-col items-center border-r border-border bg-surface py-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-elevated text-text">
        <Hammer size={18} />
      </div>

      <nav className="mt-6 flex flex-1 flex-col items-center gap-1">
        {items.map((item) => (
          <Tooltip key={item.to} content={item.label} side="right">
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative flex h-9 w-9 items-center justify-center rounded-md transition-colors',
                  isActive
                    ? 'bg-hover text-text'
                    : 'text-muted hover:bg-hover/60 hover:text-secondary',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute -left-3 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-text" />
                  )}
                  {item.icon}
                </>
              )}
            </NavLink>
          </Tooltip>
        ))}
      </nav>
    </aside>
  );
}
