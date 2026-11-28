import {
  Download,
  Pause,
  Play,
  X,
  Check,
  Clock,
  Loader2,
  AlertTriangle,
  Boxes,
  Gamepad2,
  Package,
} from 'lucide-react';
import { downloads } from '@/services/mockData';
import { PageHeader, EmptyState } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import type { DownloadTask } from '@/types';

const typeIcon = {
  runner: <Boxes size={15} />,
  dependency: <Package size={15} />,
  game: <Gamepad2 size={15} />,
};

const statusTone = {
  queued: 'muted',
  downloading: 'accent',
  paused: 'warning',
  done: 'success',
  error: 'error',
} as const;

export function DownloadsPage() {
  const active = downloads.filter(
    (d) => d.status === 'downloading' || d.status === 'paused' || d.status === 'queued',
  );
  const done = downloads.filter((d) => d.status === 'done');

  return (
    <>
      <PageHeader
        title="Downloads"
        subtitle={
          active.length
            ? `${active.length} active · ${done.length} completed`
            : `${done.length} completed downloads`
        }
        actions={
          <Button variant="secondary" size="md">
            <Pause size={15} />
            Pause all
          </Button>
        }
      />

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {active.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-muted">
              Active
            </h2>
            <div className="flex flex-col gap-2">
              {active.map((d) => (
                <DownloadRow key={d.id} task={d} />
              ))}
            </div>
          </div>
        )}

        {done.length > 0 && (
          <div>
            <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-muted">
              Completed
            </h2>
            <div className="flex flex-col gap-2">
              {done.map((d) => (
                <DownloadRow key={d.id} task={d} />
              ))}
            </div>
          </div>
        )}

        {downloads.length === 0 && (
          <EmptyState
            icon={<Download size={22} />}
            title="No downloads"
            description="Runner and dependency downloads will appear here."
          />
        )}
      </div>
    </>
  );
}

function DownloadRow({ task }: { task: DownloadTask }) {
  const active = task.status === 'downloading';
  const paused = task.status === 'paused';
  const queued = task.status === 'queued';
  const isDone = task.status === 'done';

  return (
    <div className="surface flex items-center gap-4 rounded-lg p-3.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-elevated text-secondary">
        {typeIcon[task.type]}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-[13px] font-medium text-text">
            {task.name}
          </p>
          <div className="flex items-center gap-3 text-xs text-muted">
            {!isDone && (
              <span className="font-mono">{task.progress}%</span>
            )}
            <Badge tone={statusTone[task.status]} className="capitalize">
              {task.status}
            </Badge>
          </div>
        </div>

        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-hover">
          <div
            className={cn(
              'h-full rounded-full transition-all',
              isDone
                ? 'bg-success'
                : paused
                  ? 'bg-warning'
                  : queued
                    ? 'bg-muted'
                    : 'bg-accent',
            )}
            style={{ width: `${task.progress}%` }}
          />
        </div>

        <div className="mt-1.5 flex items-center gap-3 text-xs text-muted">
          <span>{(task.sizeMB / 1024).toFixed(1)} GB</span>
          {active && (
            <>
              <span>·</span>
              <span className="font-mono">{task.speedMBps.toFixed(1)} MB/s</span>
            </>
          )}
          {isDone && (
            <>
              <span>·</span>
              <span className="flex items-center gap-1 text-success">
                <Check size={12} /> Complete
              </span>
            </>
          )}
          {queued && (
            <>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock size={12} /> Waiting
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {isDone ? (
          <Button variant="ghost" size="icon" aria-label="Dismiss">
            <X size={16} />
          </Button>
        ) : paused ? (
          <Button variant="ghost" size="icon" aria-label="Resume">
            <Play size={16} />
          </Button>
        ) : queued ? (
          <Button variant="ghost" size="icon" aria-label="Remove">
            <X size={16} />
          </Button>
        ) : active ? (
          <>
            <Button variant="ghost" size="icon" aria-label="Pause">
              <Pause size={16} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Cancel">
              <X size={16} />
            </Button>
          </>
        ) : (
          <AlertTriangle size={16} className="text-error" />
        )}
      </div>
    </div>
  );
}

export { Loader2 };
