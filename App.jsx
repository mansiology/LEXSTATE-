import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Contracts from './pages/Contracts';
import LegalWordIndex from './pages/LegalWordIndex';
import UndoHistory from './pages/UndoHistory';
import ReviewQueue from './pages/ReviewQueue';
import ClauseViewer from './pages/ClauseViewer';
import RiskAnalyzer from './pages/RiskAnalyzer';
import RulebookHub from './pages/RulebookHub';
import FormattingSafety from './pages/FormattingSafety';
import RegulatoryLinker from './pages/RegulatoryLinker';
import LexSlateAI from './pages/LexSlateAI';
import { Profile, Settings, Notifications } from './pages/Placeholders';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="word-index" element={<LegalWordIndex />} />
          <Route path="undo-history" element={<UndoHistory />} />
          <Route path="review-queue" element={<ReviewQueue />} />
          <Route path="clause-viewer" element={<ClauseViewer />} />
          <Route path="risk-analyzer" element={<RiskAnalyzer />} />
          <Route path="rulebook-hub" element={<RulebookHub />} />
          <Route path="formatting-safety" element={<FormattingSafety />} />
          <Route path="regulatory-linker" element={<RegulatoryLinker />} />
          <Route path="ai" element={<LexSlateAI />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;