import { type InstallStatus } from '@/types';
import { Badge } from '@/components/ui/Badge';
import {
  Check,
  Download,
  Loader2,
  CircleDashed,
  RefreshCw,
} from 'lucide-react';

const map: Record<
  InstallStatus,
  { label: string; tone: 'success' | 'accent' | 'muted' | 'warning'; icon: React.ReactNode }
> = {
  installed: { label: 'Installed', tone: 'success', icon: <Check size={11} /> },
  downloading: {
    label: 'Downloading',
    tone: 'accent',
    icon: <Download size={11} />,
  },
  'not-installed': {
    label: 'Not installed',
    tone: 'muted',
    icon: <CircleDashed size={11} />,
  },
  updating: { label: 'Updating', tone: 'warning', icon: <RefreshCw size={11} /> },
};

export function InstallStatusBadge({ status }: { status: InstallStatus }) {
  const m = map[status];
  return (
    <Badge tone={m.tone}>
      {m.icon}
      {m.label}
    </Badge>
  );
}

export function StatusDot({ status }: { status: InstallStatus }) {
  const colors: Record<InstallStatus, string> = {
    installed: 'bg-success',
    downloading: 'bg-accent',
    'not-installed': 'bg-muted',
    updating: 'bg-warning',
  };
  return (
    <span
      className={`inline-block h-1.5 w-1.5 rounded-full ${colors[status]}`}
      aria-hidden
    />
  );
}

export { Loader2 };
