import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AIStudyNotesGenerator from './pages/ai-study-notes-generator';
import GeneratedNotesDisplay from './pages/generated-notes-display';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIStudyNotesGenerator />} />
        <Route path="/ai-study-notes-generator" element={<AIStudyNotesGenerator />} />
        <Route path="/generated-notes-display" element={<GeneratedNotesDisplay />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
