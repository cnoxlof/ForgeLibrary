import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/services/theme';
import { AppLayout } from '@/components/layout/AppLayout';
import { LibraryPage } from '@/features/library/LibraryPage';
import { GameDetailsPage } from '@/features/game-details/GameDetailsPage';
import { DownloadsPage } from '@/features/downloads/DownloadsPage';
import { RunnersPage } from '@/features/runners/RunnersPage';
import { PrefixesPage } from '@/features/prefixes/PrefixesPage';
import { SettingsPage } from '@/features/settings/SettingsPage';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<LibraryPage />} />
            <Route path="/games/:id" element={<GameDetailsPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/runners" element={<RunnersPage />} />
            <Route path="/prefixes" element={<PrefixesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
