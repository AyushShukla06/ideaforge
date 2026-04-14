import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import PublicLayout from './components/layout/PublicLayout';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import GenerateIdea from './pages/GenerateIdea';
import IdeaDetail from './pages/IdeaDetail';
import IdeaHistory from './pages/IdeaHistory';
import ProfileSettings from './pages/ProfileSettings';
import RoastIdea from './pages/RoastIdea';
import Onboarding from './pages/Onboarding';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/roast" element={<RoastIdea />} />
          <Route path="/onboarding" element={<Onboarding />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/generate" element={<GenerateIdea />} />
          <Route path="/idea/:slug" element={<IdeaDetail />} />
          <Route path="/history" element={<IdeaHistory />} />
          <Route path="/settings" element={<ProfileSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
