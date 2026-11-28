import {
  FolderTree,
  Plus,
  MoreHorizontal,
  Trash2,
  FolderCog,
  Wrench,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import { prefixes } from '@/services/mockData';
import { PageHeader, EmptyState } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { DropdownMenu } from '@/components/ui/DropdownMenu';
import type { Prefix } from '@/types';

export function PrefixesPage() {
  const [query, setQuery] = useState('');
  const list = prefixes.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.game.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <PageHeader
        title="Prefixes"
        subtitle={`${prefixes.length} Wine prefixes`}
        actions={
          <Button variant="primary" size="md">
            <Plus size={15} />
            New prefix
          </Button>
        }
      />

      <div className="border-b border-border px-6 py-3">
        <div className="w-full max-w-sm">
          <Input
            placeholder="Search prefixes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            icon={<Search size={15} />}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {list.length === 0 ? (
          <EmptyState
            icon={<FolderTree size={22} />}
            title={query ? 'No matching prefixes' : 'No prefixes yet'}
            description={
              query
                ? 'Try a different search.'
                : 'Create a Wine prefix to manage a Windows environment for a game.'
            }
            action={
              !query && (
                <Button variant="primary">
                  <Plus size={15} />
                  Create prefix
                </Button>
              )
            }
          />
        ) : (
          <div className="surface overflow-hidden rounded-lg">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-muted">
                  <th className="px-4 py-2.5 font-medium">Name</th>
                  <th className="px-4 py-2.5 font-medium">Game</th>
                  <th className="hidden px-4 py-2.5 font-medium md:table-cell">Architecture</th>
                  <th className="hidden px-4 py-2.5 font-medium lg:table-cell">Runner</th>
                  <th className="hidden px-4 py-2.5 font-medium lg:table-cell">Size</th>
                  <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Modified</th>
                  <th className="w-10 px-4 py-2.5" />
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <PrefixRow key={p.id} prefix={p} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

function PrefixRow({ prefix }: { prefix: Prefix }) {
  return (
    <tr className="border-b border-border-subtle last:border-0 transition-colors hover:bg-hover/40">
      <td className="px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-elevated text-muted">
            <FolderTree size={14} />
          </span>
          <span className="font-medium text-text">{prefix.name}</span>
        </div>
      </td>
      <td className="px-4 py-3 text-secondary">{prefix.game}</td>
      <td className="hidden px-4 py-3 md:table-cell">
        <Badge tone="muted">{prefix.arch}</Badge>
      </td>
      <td className="hidden px-4 py-3 text-secondary lg:table-cell">
        {prefix.runner}
      </td>
      <td className="hidden px-4 py-3 text-muted lg:table-cell">
        {(prefix.sizeMB / 1024).toFixed(1)} GB
      </td>
      <td className="hidden px-4 py-3 text-muted sm:table-cell">
        {prefix.lastModified}
      </td>
      <td className="px-4 py-3 text-right">
        <DropdownMenu
          align="end"
          trigger={() => (
            <Button variant="ghost" size="icon" aria-label="More">
              <MoreHorizontal size={16} />
            </Button>
          )}
          items={[
            { label: 'Open folder', icon: <FolderCog size={14} />, onSelect: () => {} },
            { label: 'Run winecfg', icon: <Wrench size={14} />, onSelect: () => {} },
            {
              label: 'Delete',
              icon: <Trash2 size={14} />,
              danger: true,
              onSelect: () => {},
            },
          ]}
        />
      </td>
    </tr>
  );
}
