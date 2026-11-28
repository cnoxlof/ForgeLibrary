import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Play,
  Settings2,
  SlidersHorizontal,
  FolderCog,
  TerminalSquare,
  Wrench,
  MoreHorizontal,
  Clock,
  HardDrive,
  Calendar,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import { games } from '@/services/mockData';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Select, Field, Toggle } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { InstallStatusBadge } from '@/components/games/InstallStatusBadge';
import { DropdownMenu } from '@/components/ui/DropdownMenu';
import { cn } from '@/lib/utils';

export function GameDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const game = games.find((g) => g.id === id);
  const [tab, setTab] = useState('overview');

  if (!game) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <h2 className="text-lg font-semibold text-text">Game not found</h2>
        <p className="text-sm text-secondary">
          This game may have been removed from your library.
        </p>
        <Button variant="secondary" onClick={() => navigate('/')}>
          <ArrowLeft size={15} />
          Back to library
        </Button>
      </div>
    );
  }

  const installed = game.status === 'installed' || game.status === 'updating';

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      {/* Banner */}
      <div className="relative h-56 w-full shrink-0 overflow-hidden border-b border-border sm:h-64">
        <img
          src={game.banner}
          alt=""
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        <div className="absolute left-4 top-4">
          <Link to="/">
            <Button variant="secondary" size="sm">
              <ArrowLeft size={14} />
              Library
            </Button>
          </Link>
        </div>
        <div className="absolute right-4 top-4">
          <DropdownMenu
            align="end"
            trigger={() => (
              <Button variant="secondary" size="icon" aria-label="More actions">
                <MoreHorizontal size={16} />
              </Button>
            )}
            items={[
              {
                label: 'Refresh metadata',
                icon: <RefreshCw size={14} />,
                onSelect: () => {},
              },
              {
                label: 'Open install folder',
                icon: <FolderCog size={14} />,
                onSelect: () => {},
              },
              {
                label: 'Remove from library',
                icon: <Trash2 size={14} />,
                danger: true,
                onSelect: () => navigate('/'),
              },
            ]}
          />
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 px-6 pt-5 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <InstallStatusBadge status={game.status} />
            <Badge tone="muted">{game.runnerLabel}</Badge>
            {game.genres.slice(0, 2).map((g) => (
              <Badge key={g} tone="muted">
                {g}
              </Badge>
            ))}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-text">
            {game.title}
          </h1>
          <p className="mt-1 text-sm text-secondary">{game.developer}</p>
        </div>
        <div className="flex items-center gap-2">
          {installed ? (
            <Button variant="primary" size="lg">
              <Play size={16} className="fill-current" />
              Play
            </Button>
          ) : (
            <Button variant="primary" size="lg">
              <RefreshCw size={15} />
              Install
            </Button>
          )}
          <Button variant="secondary" size="lg">
            <Settings2 size={15} />
            Configure
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 px-6">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'compatibility', label: 'Compatibility', icon: <Wrench size={14} /> },
            { id: 'graphics', label: 'Graphics', icon: <SlidersHorizontal size={14} /> },
            { id: 'prefix', label: 'Prefix', icon: <FolderCog size={14} /> },
            { id: 'environment', label: 'Environment', icon: <TerminalSquare size={14} /> },
          ]}
        />
      </div>

      <div className="px-6 py-6">
        {tab === 'overview' && <OverviewTab game={game} />}
        {tab === 'compatibility' && <CompatibilityTab />}
        {tab === 'graphics' && <GraphicsTab />}
        {tab === 'prefix' && <PrefixTab />}
        {tab === 'environment' && <EnvironmentTab />}
      </div>
    </div>
  );
}

function MetaRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-border-subtle py-2.5">
      <span className="flex items-center gap-2 text-sm text-secondary">
        <span className="text-muted">{icon}</span>
        {label}
      </span>
      <span className="text-sm text-text">{value}</span>
    </div>
  );
}

function Section({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('surface rounded-lg p-5', className)}>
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

function OverviewTab({ game }: { game: (typeof games)[number] }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Section title="About" description="">
          <p className="text-sm leading-relaxed text-secondary">
            {game.summary}
          </p>
        </Section>
        <div className="mt-5">
          <Section title="Details">
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              <MetaRow
                icon={<HardDrive size={15} />}
                label="Install size"
                value={`${game.installSizeGB.toFixed(1)} GB`}
              />
              <MetaRow
                icon={<Clock size={15} />}
                label="Hours played"
                value={`${(game.hoursPlayed ?? 0).toFixed(1)} h`}
              />
              <MetaRow
                icon={<Clock size={15} />}
                label="Last played"
                value={game.lastPlayed ?? 'Never'}
              />
              <MetaRow
                icon={<Calendar size={15} />}
                label="Released"
                value={game.releaseYear ?? '—'}
              />
            </div>
          </Section>
        </div>
      </div>
      <div>
        <Section title="Quick actions">
          <div className="flex flex-col gap-2">
            <Button variant="secondary" className="justify-start">
              <Play size={15} /> Launch with defaults
            </Button>
            <Button variant="secondary" className="justify-start">
              <TerminalSquare size={15} /> Launch with arguments
            </Button>
            <Button variant="ghost" className="justify-start text-error">
              <Trash2 size={15} /> Uninstall
            </Button>
          </div>
        </Section>
      </div>
    </div>
  );
}

function CompatibilityTab() {
  const [dxvk, setDxvk] = useState(true);
  const [vkd3d, setVkd3d] = useState(true);
  const [esync, setEsync] = useState(true);
  const [fsync, setFsync] = useState(true);
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Section
        title="Runner"
        description="Choose the compatibility layer used to run this game."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Runner version">
            <Select
              ariaLabel="Runner version"
              value="proton-ge"
              onChange={() => {}}
              options={[
                { value: 'proton-ge', label: 'Proton-GE 9-20' },
                { value: 'proton', label: 'Proton 9.0' },
                { value: 'wine', label: 'Wine 9.0 Staging' },
                { value: 'wine80', label: 'Wine 8.0' },
              ]}
            />
          </Field>
          <Field label="UMU runner" hint="Used by Proton outside Steam.">
            <Select
              ariaLabel="UMU runner"
              value="umu12"
              onChange={() => {}}
              options={[
                { value: 'umu12', label: 'UMU 1.2' },
                { value: 'none', label: 'Not used' },
              ]}
            />
          </Field>
        </div>
      </Section>

      <Section
        title="Translation layers"
        description="DirectX to Vulkan translation layers for Windows games."
      >
        <div className="flex flex-col gap-4">
          <ToggleRow
            label="DXVK"
            hint="Translate DirectX 9/10/11 to Vulkan"
            checked={dxvk}
            onChange={setDxvk}
          />
          <ToggleRow
            label="VKD3D"
            hint="Translate DirectX 12 to Vulkan"
            checked={vkd3d}
            onChange={setVkd3d}
          />
          <div className="grid grid-cols-2 gap-4">
            <Field label="DXVK version">
              <Select
                ariaLabel="DXVK version"
                value="24"
                onChange={() => {}}
                options={[
                  { value: '24', label: 'DXVK 2.4' },
                  { value: '23', label: 'DXVK 2.3' },
                ]}
              />
            </Field>
            <Field label="VKD3D version">
              <Select
                ariaLabel="VKD3D version"
                value="213"
                onChange={() => {}}
                options={[
                  { value: '213', label: 'VKD3D 2.13' },
                  { value: '212', label: 'VKD3D 2.12' },
                ]}
              />
            </Field>
          </div>
        </div>
      </Section>

      <Section
        title="Synchronization"
        description="Performance-related synchronization primitives."
      >
        <div className="flex flex-col gap-4">
          <ToggleRow
            label="ESync"
            hint="Event-based synchronization"
            checked={esync}
            onChange={setEsync}
          />
          <ToggleRow
            label="FSync"
            hint="Futex-based synchronization (newer)"
            checked={fsync}
            onChange={setFsync}
          />
        </div>
      </Section>

      <Section
        title="DLL overrides"
        description="Force native or built-in Wine implementations of specific DLLs."
      >
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 font-mono text-[13px] text-secondary">
            <span className="w-32 text-muted">d3d11</span>
            <Select
              ariaLabel="d3d11 override"
              value="native"
              onChange={() => {}}
              className="w-32"
              options={[
                { value: 'native', label: 'native' },
                { value: 'builtin', label: 'builtin' },
                { value: 'native,builtin', label: 'native,builtin' },
              ]}
            />
          </div>
          <div className="flex items-center gap-2 font-mono text-[13px] text-secondary">
            <span className="w-32 text-muted">dxgi</span>
            <Select
              ariaLabel="dxgi override"
              value="native"
              onChange={() => {}}
              className="w-32"
              options={[
                { value: 'native', label: 'native' },
                { value: 'builtin', label: 'builtin' },
              ]}
            />
          </div>
          <Button variant="ghost" size="sm" className="mt-1 w-fit">
            + Add override
          </Button>
        </div>
      </Section>
    </div>
  );
}

function GraphicsTab() {
  const [fps, setFps] = useState(false);
  const [vkDedicated, setVkDedicated] = useState(true);
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Section title="Renderer" description="Vulkan device and presentation options.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Vulkan device">
            <Select
              ariaLabel="Vulkan device"
              value="radv"
              onChange={() => {}}
              options={[
                { value: 'radv', label: 'AMD RADV' },
                { value: 'amdvlk', label: 'AMDVLK' },
                { value: 'nvidia', label: 'NVIDIA proprietary' },
                { value: 'anv', label: 'Intel ANV' },
              ]}
            />
          </Field>
          <Field label="Frame rate limit">
            <Select
              ariaLabel="Frame rate limit"
              value="0"
              onChange={() => {}}
              options={[
                { value: '0', label: 'Unlimited' },
                { value: '60', label: '60 FPS' },
                { value: '120', label: '120 FPS' },
                { value: '144', label: '144 FPS' },
              ]}
            />
          </Field>
        </div>
        <div className="mt-4 flex flex-col gap-4">
          <ToggleRow
            label="Dedicated VRAM"
            hint="Use dedicated GPU memory"
            checked={vkDedicated}
            onChange={setVkDedicated}
          />
          <ToggleRow
            label="MangoHud overlay"
            hint="Show FPS, frame pacing, and VRAM"
            checked={fps}
            onChange={setFps}
          />
        </div>
      </Section>

      <Section title="Display" description="Output and windowing behavior.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Window mode">
            <Select
              ariaLabel="Window mode"
              value="fullscreen"
              onChange={() => {}}
              options={[
                { value: 'fullscreen', label: 'Fullscreen' },
                { value: 'borderless', label: 'Borderless window' },
                { value: 'windowed', label: 'Windowed' },
              ]}
            />
          </Field>
          <Field label="Resolution">
            <Select
              ariaLabel="Resolution"
              value="native"
              onChange={() => {}}
              options={[
                { value: 'native', label: 'Native' },
                { value: '1080', label: '1920 × 1080' },
                { value: '1440', label: '2560 × 1440' },
              ]}
            />
          </Field>
        </div>
      </Section>
    </div>
  );
}

function PrefixTab() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Section title="Prefix" description="The Wine prefix (fake Windows drive) for this game.">
        <Field label="Prefix location">
          <Input
            readOnly
            value="~/.local/share/forge/prefixes/eldoria"
            className="font-mono text-[13px]"
          />
        </Field>
        <div className="mt-3 grid grid-cols-2 gap-4">
          <Field label="Architecture">
            <Select
              ariaLabel="Architecture"
              value="win64"
              onChange={() => {}}
              options={[
                { value: 'win64', label: 'win64' },
                { value: 'win32', label: 'win32' },
              ]}
            />
          </Field>
          <Field label="Windows version">
            <Select
              ariaLabel="Windows version"
              value="win10"
              onChange={() => {}}
              options={[
                { value: 'win10', label: 'Windows 10' },
                { value: 'win7', label: 'Windows 7' },
                { value: 'winxp', label: 'Windows XP' },
              ]}
            />
          </Field>
        </div>
      </Section>

      <Section title="Maintenance" description="Safely reset or recreate this prefix.">
        <div className="flex flex-col gap-2">
          <Button variant="secondary" className="justify-start">
            <FolderCog size={15} /> Open prefix in file manager
          </Button>
          <Button variant="secondary" className="justify-start">
            <Wrench size={15} /> Run winecfg
          </Button>
          <Button variant="secondary" className="justify-start">
            <RefreshCw size={15} /> Recreate prefix
          </Button>
          <Button variant="ghost" className="justify-start text-error">
            <Trash2 size={15} /> Delete prefix
          </Button>
        </div>
      </Section>
    </div>
  );
}

function EnvironmentTab() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Section title="Launch arguments" description="Arguments passed to the game executable.">
        <Field label="Arguments" hint="One per line, or a single line.">
          <textarea
            className="h-24 w-full resize-none rounded-md border border-border bg-surface px-3 py-2 font-mono text-[13px] text-text placeholder:text-muted focus:border-accent-border"
            defaultValue={'-windowed -noborder -novid'}
          />
        </Field>
        <div className="mt-4">
          <Field label="Pre-launch command" hint="Run a shell command before the game starts.">
            <Input className="font-mono text-[13px]" placeholder="mangohud %command%" />
          </Field>
        </div>
      </Section>

      <Section title="Environment variables" description="Variables set in the game's process environment.">
        <div className="flex flex-col gap-2.5">
          <EnvRow name="WINEDEBUG" value="-all" />
          <EnvRow name="DXVK_LOG_LEVEL" value="none" />
          <EnvRow name="PROTON_HIDE_NVIDIA_GPU" value="0" />
          <EnvRow name="WINEESYNC" value="1" />
          <Button variant="ghost" size="sm" className="mt-1 w-fit">
            + Add variable
          </Button>
        </div>
      </Section>

      <Section title="Custom commands" description="Run arbitrary commands in the prefix context.">
        <Field label="Custom command">
          <Input className="font-mono text-[13px]" placeholder="wine regedit" />
        </Field>
        <div className="mt-3 flex gap-2">
          <Button variant="secondary">Run in prefix</Button>
          <Button variant="ghost">Run in terminal</Button>
        </div>
      </Section>
    </div>
  );
}

function ToggleRow({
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

function EnvRow({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <Input
        defaultValue={name}
        className="w-48 font-mono text-[13px]"
        aria-label="Variable name"
      />
      <span className="text-muted">=</span>
      <Input
        defaultValue={value}
        className="flex-1 font-mono text-[13px]"
        aria-label="Variable value"
      />
    </div>
  );
}
