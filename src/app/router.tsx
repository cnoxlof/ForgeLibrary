
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import LibraryPage from "../features/library/LibraryPage";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-secondary">
        This section is under development.
      </p>
    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<LibraryPage />} />

          <Route
            path="downloads"
            element={<PlaceholderPage title="Downloads" />}
          />

          <Route
            path="runners"
            element={<PlaceholderPage title="Runners" />}
          />

          <Route
            path="prefixes"
            element={<PlaceholderPage title="Prefixes" />}
          />

          <Route
            path="settings"
            element={<PlaceholderPage title="Settings" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
