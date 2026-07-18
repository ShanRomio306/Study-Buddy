import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import FlashCardsPage from './pages/FlashCardsPage';
import ResearchAssistantPage from './pages/ResearchAssistantPage';
import QuizPage from './pages/QuizPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/flashcards" replace />} />
          <Route path="flashcards" element={<FlashCardsPage />} />
          <Route path="research" element={<ResearchAssistantPage />} />
          <Route path="quiz" element={<QuizPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
