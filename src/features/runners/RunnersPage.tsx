import { useState } from 'react';
import {
  Boxes,
  Star,
  Trash2,
  Download,
  MoreHorizontal,
  Check,
} from 'lucide-react';
import { runners } from '@/services/mockData';
import { PageHeader, EmptyState } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { DropdownMenu } from '@/components/ui/DropdownMenu';
import type { Runner, RunnerKind } from '@/types';

const kindLabels: Record<RunnerKind, string> = {
  wine: 'Wine',
  proton: 'Proton',
  'proton-ge': 'Proton-GE',
  umu: 'UMU',
  native: 'Native',
};

const kindFilters = [
  { id: 'all', label: 'All' },
  { id: 'wine', label: 'Wine' },
  { id: 'proton', label: 'Proton' },
  { id: 'proton-ge', label: 'Proton-GE' },
  { id: 'umu', label: 'UMU' },
];

export function RunnersPage() {
  const [filter, setFilter] = useState('all');
  const list = runners.filter(
    (r) => filter === 'all' || r.kind === filter,
  );

  return (
    <>
      <PageHeader
        title="Runners"
        subtitle={`${runners.filter((r) => r.installed).length} installed compatibility tools`}
        actions={
          <Button variant="primary" size="md">
            <Download size={15} />
            Install runner
          </Button>
        }
      />

      <div className="px-6 pt-4">
        <Tabs
          value={filter}
          onChange={setFilter}
          tabs={kindFilters.map((f) => ({ id: f.id, label: f.label }))}
        />
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {list.length === 0 ? (
          <EmptyState
            icon={<Boxes size={22} />}
            title="No runners in this category"
            description="Install a runner to run Windows games through compatibility layers."
            action={
              <Button variant="primary">
                <Download size={15} />
                Install {kindLabels[filter as RunnerKind] ?? 'runner'}
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {list.map((r) => (
              <RunnerCard key={r.id} runner={r} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function RunnerCard({ runner }: { runner: Runner }) {
  return (
    <div className="surface flex flex-col gap-3 rounded-lg p-4 transition-colors hover:border-hover">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-elevated text-text">
            <Boxes size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-semibold text-text">
                {runner.name}
              </h3>
              {runner.default && (
                <Badge tone="accent">
                  <Star size={10} className="fill-current" />
                  Default
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted">{runner.version}</p>
          </div>
        </div>
        <DropdownMenu
          align="end"
          trigger={() => (
            <Button variant="ghost" size="icon" aria-label="More">
              <MoreHorizontal size={16} />
            </Button>
          )}
          items={[
            { label: 'Set as default', icon: <Star size={14} />, onSelect: () => {} },
            { label: 'Reinstall', icon: <Download size={14} />, onSelect: () => {} },
            {
              label: 'Remove',
              icon: <Trash2 size={14} />,
              danger: true,
              onSelect: () => {},
            },
          ]}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-muted">
        <span>{runner.sizeMB} MB</span>
        {runner.upstream && (
          <span className="truncate font-mono text-[11px]">{runner.upstream}</span>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-border-subtle pt-3">
        {runner.installed ? (
          <Badge tone="success">
            <Check size={11} />
            Installed
          </Badge>
        ) : (
          <Badge tone="muted">Not installed</Badge>
        )}
        <Button
          variant={runner.installed ? 'secondary' : 'primary'}
          size="sm"
        >
          {runner.installed ? (
            'Manage'
          ) : (
            <>
              <Download size={14} />
              Install
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
