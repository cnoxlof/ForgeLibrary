import { useMemo, useState } from 'react';
import { games as allGames } from '@/services/mockData';
import type { Game, InstallStatus, RunnerKind, SortKey } from '@/types';

export type LibraryFilters = {
  query: string;
  sort: SortKey;
  runner: RunnerKind | 'all';
  status: InstallStatus | 'all';
};

export function useLibrary() {
  const [filters, setFilters] = useState<LibraryFilters>({
    query: '',
    sort: 'title',
    runner: 'all',
    status: 'all',
  });

  const games = useMemo(() => allGames, []);

  const filtered = useMemo(() => {
    let list = [...games];
    const q = filters.query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.developer.toLowerCase().includes(q) ||
          g.genres.some((x) => x.toLowerCase().includes(q)),
      );
    }
    if (filters.runner !== 'all') {
      list = list.filter((g) => g.runner === filters.runner);
    }
    if (filters.status !== 'all') {
      list = list.filter((g) => g.status === filters.status);
    }
    list.sort((a, b) => {
      switch (filters.sort) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'install-size':
          return b.installSizeGB - a.installSizeGB;
        case 'runner':
          return a.runnerLabel.localeCompare(b.runnerLabel);
        case 'last-played':
          return (
            (b.lastPlayed ?? '').localeCompare(a.lastPlayed ?? '')
          );
        default:
          return 0;
      }
    });
    return list;
  }, [games, filters]);

  return { games, filtered, filters, setFilters };
}
