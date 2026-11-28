import { useState } from 'react';
import {
  Palette,
  LayoutGrid,
  Database,
  Bell,
  Info,
  Check,
  Library as LibraryIcon,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Tabs } from '@/components/ui/Tabs';
import { Field, Toggle, Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme, ACCENT_PRESETS } from '@/services/theme';
import { cn } from '@/lib/utils';

export function SettingsPage() {
  const [tab, setTab] = useState('appearance');

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Application appearance, library preferences, and more."
      />
      <div className="px-6 pt-4">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'appearance', label: 'Appearance', icon: <Palette size={14} /> },
            { id: 'library', label: 'Library', icon: <LibraryIcon size={14} /> },
            { id: 'downloads', label: 'Downloads', icon: <Database size={14} /> },
            { id: 'notifications', label: 'Notifications', icon: <Bell size={14} /> },
            { id: 'about', label: 'About', icon: <Info size={14} /> },
          ]}
        />
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {tab === 'appearance' && <AppearanceTab />}
        {tab === 'library' && <LibraryTab />}
        {tab === 'downloads' && <DownloadsTab />}
        {tab === 'notifications' && <NotificationsTab />}
        {tab === 'about' && <AboutTab />}
      </div>
    </>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="surface mb-5 rounded-lg p-5">
      <div className="mb-4">
        <h3 className="text-[15px] font-semibold text-text">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-secondary">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function AppearanceTab() {
  const { accent, setAccent, density, setDensity } = useTheme();

  return (
    <div className="mx-auto max-w-2xl">
      <Section
        title="Accent color"
        description="Used sparingly for active items, focus rings, and progress. The interface stays monochrome."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {ACCENT_PRESETS.map((p) => {
            const active = p.id === accent.id;
            return (
              <button
                key={p.id}
                onClick={() => setAccent(p.id)}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-lg border p-3 transition-colors',
                  active
                    ? 'border-accent-border bg-accent-soft'
                    : 'border-border bg-elevated hover:border-hover',
                )}
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full"
                  style={{ backgroundColor: p.color }}
                >
                  {active && <Check size={14} className="text-bg" />}
                </span>
                <span className="text-xs text-secondary">{p.label}</span>
              </button>
            );
          })}
        </div>
      </Section>

      <Section
        title="Interface density"
        description="Adjust spacing between elements across the app."
      >
        <div className="flex flex-col gap-3">
          <DensityOption
            label="Comfortable"
            description="More padding, easier scanning."
            active={density === 'comfortable'}
            onSelect={() => setDensity('comfortable')}
          />
          <DensityOption
            label="Compact"
            description="Tighter spacing for power users."
            active={density === 'compact'}
            onSelect={() => setDensity('compact')}
          />
        </div>
      </Section>

      <Section
        title="Theme"
        description="ForgeLibrary currently ships with a dark theme. Light theme support is planned."
      >
        <Field label="Color scheme">
          <Select
            ariaLabel="Color scheme"
            value="dark"
            onChange={() => {}}
            options={[
              { value: 'dark', label: 'Dark (default)' },
              { value: 'light', label: 'Light (coming soon)' },
              { value: 'system', label: 'Follow system (coming soon)' },
            ]}
          />
        </Field>
      </Section>
    </div>
  );
}

function DensityOption({
  label,
  description,
  active,
  onSelect,
}: {
  label: string;
  description: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'flex items-center justify-between rounded-md border p-3 text-left transition-colors',
        active
          ? 'border-accent-border bg-accent-soft'
          : 'border-border bg-elevated hover:border-hover',
      )}
    >
      <div>
        <p className="text-[13px] font-medium text-text">{label}</p>
        <p className="mt-0.5 text-xs text-muted">{description}</p>
      </div>
      <span
        className={cn(
          'flex h-4 w-4 items-center justify-center rounded-full border',
          active ? 'border-accent bg-accent' : 'border-border',
        )}
      >
        {active && <span className="h-1.5 w-1.5 rounded-full bg-bg" />}
      </span>
    </button>
  );
}

function LibraryTab() {
  const [autoImport, setAutoImport] = useState(false);
  const [showHidden, setShowHidden] = useState(false);
  return (
    <div className="mx-auto max-w-2xl">
      <Section title="Library">
        <div className="flex flex-col gap-4">
          <Row
            label="Automatically import detected games"
            hint="Scan common Steam prefixes and install folders on launch"
            checked={autoImport}
            onChange={setAutoImport}
          />
          <Row
            label="Show hidden games"
            checked={showHidden}
            onChange={setShowHidden}
          />
        </div>
        <div className="mt-4">
          <Field label="Default cover art aspect ratio">
            <Select
              ariaLabel="Cover aspect ratio"
              value="3-4"
              onChange={() => {}}
              options={[
                { value: '3-4', label: '3:4 (portrait)' },
                { value: '2-3', label: '2:3 (portrait)' },
                { value: '16-9', label: '16:9 (landscape)' },
              ]}
            />
          </Field>
        </div>
      </Section>
      <Section title="Library directories" description="Folders scanned for installed games.">
        <div className="flex flex-col gap-2">
          {['~/.local/share/Steam', '~/Games', '/mnt/library/games'].map(
            (d) => (
              <div
                key={d}
                className="flex items-center justify-between rounded-md border border-border bg-elevated px-3 py-2"
              >
                <span className="font-mono text-[13px] text-secondary">{d}</span>
                <Button variant="ghost" size="sm">
                  Remove
                </Button>
              </div>
            ),
          )}
          <Button variant="secondary" size="sm" className="mt-1 w-fit">
            + Add directory
          </Button>
        </div>
      </Section>
    </div>
  );
}

function DownloadsTab() {
  return (
    <div className="mx-auto max-w-2xl">
      <Section title="Download location">
        <Field label="Default download path" hint="Where runner and dependency archives are stored.">
          <Input
            readOnly
            value="~/.local/share/forge/downloads"
            className="font-mono text-[13px]"
          />
        </Field>
        <div className="mt-3">
          <Field label="Concurrent downloads">
            <Select
              ariaLabel="Concurrent downloads"
              value="3"
              onChange={() => {}}
              options={[
                { value: '1', label: '1' },
                { value: '2', label: '2' },
                { value: '3', label: '3' },
                { value: '5', label: '5' },
              ]}
            />
          </Field>
        </div>
      </Section>
      <Section title="Bandwidth">
        <Field label="Speed limit">
          <Select
            ariaLabel="Speed limit"
            value="0"
            onChange={() => {}}
            options={[
              { value: '0', label: 'Unlimited' },
              { value: '10', label: '10 MB/s' },
              { value: '50', label: '50 MB/s' },
              { value: '100', label: '100 MB/s' },
            ]}
          />
        </Field>
      </Section>
    </div>
  );
}

function NotificationsTab() {
  const [updates, setUpdates] = useState(true);
  const [downloadsDone, setDownloadsDone] = useState(true);
  const [errors, setErrors] = useState(true);
  return (
    <div className="mx-auto max-w-2xl">
      <Section title="Notifications">
        <div className="flex flex-col gap-4">
          <Row
            label="Runner updates available"
            checked={updates}
            onChange={setUpdates}
          />
          <Row
            label="Downloads completed"
            checked={downloadsDone}
            onChange={setDownloadsDone}
          />
          <Row
            label="Download errors"
            checked={errors}
            onChange={setErrors}
          />
        </div>
      </Section>
    </div>
  );
}

function AboutTab() {
  return (
    <div className="mx-auto max-w-2xl">
      <Section title="About ForgeLibrary">
        <div className="flex flex-col gap-3 text-sm">
          <Row2 label="Version" value="0.1.0 (frontend prototype)" />
          <Row2 label="Build" value="2026.11.28" />
          <Row2 label="License" value="Open source" />
          <Row2 label="Repository" value="github.com/forgelibrary" />
        </div>
      </Section>
    </div>
  );
}

function Row({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-[13px] font-medium text-text">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
      </div>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </div>
  );
}

function Row2({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border-subtle py-2">
      <span className="text-secondary">{label}</span>
      <span className="text-text">{value}</span>
    </div>
  );
}

export { cn, LayoutGrid };
