export type InstallStatus = 'installed' | 'downloading' | 'not-installed' | 'updating';

export type RunnerKind = 'wine' | 'proton' | 'proton-ge' | 'umu' | 'native';

export type Platform = 'windows' | 'linux' | 'mac';

export type Game = {
  id: string;
  title: string;
  developer: string;
  cover: string;
  banner: string;
  runner: RunnerKind;
  runnerLabel: string;
  platform: Platform;
  status: InstallStatus;
  installSizeGB: number;
  lastPlayed?: string;
  hoursPlayed?: number;
  releaseYear?: number;
  genres: string[];
  summary: string;
};

export type Runner = {
  id: string;
  name: string;
  kind: RunnerKind;
  version: string;
  installed: boolean;
  sizeMB: number;
  default: boolean;
  upstream?: string;
};

export type Prefix = {
  id: string;
  name: string;
  game: string;
  arch: 'win64' | 'win32';
  runner: string;
  path: string;
  wineVersion: string;
  created: string;
  lastModified: string;
  sizeMB: number;
};

export type DownloadTask = {
  id: string;
  name: string;
  type: 'runner' | 'dependency' | 'game';
  progress: number;
  speedMBps: number;
  sizeMB: number;
  status: 'queued' | 'downloading' | 'paused' | 'done' | 'error';
};

export type SortKey = 'title' | 'last-played' | 'install-size' | 'runner';
