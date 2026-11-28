import { Link } from 'react-router-dom';
import { MoreHorizontal, Play } from 'lucide-react';
import type { Game } from '@/types';
import { InstallStatusBadge } from '@/components/games/InstallStatusBadge';
import { Tooltip } from '@/components/ui/Tooltip';
import { cn } from '@/lib/utils';

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      to={`/games/${game.id}`}
      className="group block overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-hover"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-elevated">
        <img
          src={game.cover}
          alt={game.title}
          loading="lazy"
          className={cn(
            'h-full w-full object-cover transition-transform duration-300',
            'opacity-80 group-hover:scale-[1.03] group-hover:opacity-100',
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute right-2 top-2">
          <InstallStatusBadge status={game.status} />
        </div>
        {game.status === 'installed' && (
          <div className="absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-md border border-border/70 bg-black/50 text-text opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
            <Play size={15} className="fill-current" />
          </div>
        )}
      </div>
      <div className="flex items-start justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <h3 className="truncate text-[13px] font-medium text-text">
            {game.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted">
            {game.runnerLabel}
          </p>
        </div>
        <Tooltip content="More" side="top">
          <span
            onClick={(e) => e.preventDefault()}
            className="mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-muted opacity-0 transition-opacity hover:bg-hover hover:text-text group-hover:opacity-100"
          >
            <MoreHorizontal size={15} />
          </span>
        </Tooltip>
      </div>
    </Link>
  );
}

export function GameCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="aspect-[3/4] animate-pulse bg-elevated" />
      <div className="px-3 py-2.5">
        <div className="h-3.5 w-3/4 animate-pulse rounded bg-elevated" />
        <div className="mt-2 h-2.5 w-1/2 animate-pulse rounded bg-elevated/60" />
      </div>
    </div>
  );
}
