import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, SlidersHorizontal, Library as LibraryIcon } from 'lucide-react';
import { useLibrary } from './useLibrary';
import { GameCard, GameCardSkeleton } from './GameCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { PageHeader, EmptyState } from '@/components/ui/PageHeader';
import { Dialog } from '@/components/ui/Dialog';
import { Field } from '@/components/ui/Select';
import { games } from '@/services/mockData';
import type { SortKey } from '@/types';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'title', label: 'Title (A–Z)' },
  { value: 'last-played', label: 'Last played' },
  { value: 'install-size', label: 'Install size' },
  { value: 'runner', label: 'Runner' },
];

const runnerOptions = [
  { value: 'all', label: 'All runners' },
  { value: 'wine', label: 'Wine' },
  { value: 'proton', label: 'Proton' },
  { value: 'proton-ge', label: 'Proton-GE' },
  { value: 'umu', label: 'UMU' },
  { value: 'native', label: 'Native' },
];

const statusOptions = [
  { value: 'all', label: 'All statuses' },
  { value: 'installed', label: 'Installed' },
  { value: 'not-installed', label: 'Not installed' },
  { value: 'downloading', label: 'Downloading' },
  { value: 'updating', label: 'Updating' },
];

export function LibraryPage() {
  const { filtered, filters, setFilters, games: total } = useLibrary();
  const [loading, setLoading] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const navigate = useNavigate();

  // simulate a brief loading pass on first mount
  if (!loading && filtered.length === 0 && total.length > 0 && filters.query) {
    // no-op; handled below
  }

  const installedCount = total.filter((g) => g.status === 'installed').length;

  return (
    <>
      <PageHeader
        title="Library"
        subtitle={
          <span>
            {total.length} games · {installedCount} installed
          </span>
        }
        actions={
          <>
            <Button variant="secondary" size="md" onClick={() => setAddOpen(true)}>
              <Plus size={15} />
              Add Game
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-3 border-b border-border px-6 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full max-w-sm">
            <Input
              placeholder="Search games, developers, genres…"
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              icon={<Search size={15} />}
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <SlidersHorizontal size={15} className="text-muted" />
            <Select
              ariaLabel="Filter by runner"
              value={filters.runner}
              onChange={(v) =>
                setFilters({ ...filters, runner: v as typeof filters.runner })
              }
              options={runnerOptions}
              className="w-36"
            />
            <Select
              ariaLabel="Filter by status"
              value={filters.status}
              onChange={(v) =>
                setFilters({ ...filters, status: v as typeof filters.status })
              }
              options={statusOptions}
              className="w-40"
            />
            <Select
              ariaLabel="Sort games"
              value={filters.sort}
              onChange={(v) =>
                setFilters({ ...filters, sort: v as SortKey })
              }
              options={sortOptions}
              className="w-40"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {loading ? (
          <Grid>
            {Array.from({ length: 9 }).map((_, i) => (
              <GameCardSkeleton key={i} />
            ))}
          </Grid>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<LibraryIcon size={22} />}
            title={
              total.length === 0 ? 'Your library is empty' : 'No games found'
            }
            description={
              total.length === 0
                ? 'Add your first game to start building your collection.'
                : 'Try adjusting your search or filters.'
            }
            action={
              total.length === 0 ? (
                <Button variant="primary" onClick={() => setAddOpen(true)}>
                  <Plus size={15} />
                  Add your first game
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  onClick={() =>
                    setFilters({
                      query: '',
                      sort: 'title',
                      runner: 'all',
                      status: 'all',
                    })
                  }
                >
                  Clear filters
                </Button>
              )
            }
          />
        ) : (
          <Grid>
            {filtered.map((g) => (
              <GameCard key={g.id} game={g} />
            ))}
          </Grid>
        )}
      </div>

      <AddGameDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdded={(id) => {
          setAddOpen(false);
          navigate(`/games/${id}`);
        }}
      />
    </>
  );
}

function Grid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
      {children}
    </div>
  );
}

function AddGameDialog({
  open,
  onClose,
  onAdded,
}: {
  open: boolean;
  onClose: () => void;
  onAdded: (id: string) => void;
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Add a game"
      description="Register an existing installation or import a game directory."
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => onAdded(games[0].id)}
          >
            <Plus size={15} />
            Add game
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Field label="Game title" hint="Displayed in your library.">
          <Input placeholder="e.g. Eldoria: Sovereign Dawn" />
        </Field>
        <Field label="Executable / directory" hint="Path to the game folder or .exe.">
          <Input placeholder="/path/to/game" className="font-mono text-[13px]" />
        </Field>
        <Field label="Runner">
          <Select
            ariaLabel="Runner"
            value="proton-ge"
            onChange={() => {}}
            options={[
              { value: 'proton-ge', label: 'Proton-GE 9-20' },
              { value: 'proton', label: 'Proton 9.0' },
              { value: 'wine', label: 'Wine 9.0 Staging' },
              { value: 'native', label: 'Native Linux' },
            ]}
          />
        </Field>
      </div>
    </Dialog>
  );
}
