/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { AppShell } from "./components/AppShell";
import { LearningProvider } from "./context/LearningContext";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { CodingArenaPage } from "./pages/CodingArenaPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DsaVisualizerPage } from "./pages/DsaVisualizerPage";
import { LandingPage } from "./pages/LandingPage";
import { LearningPathsPage } from "./pages/LearningPathsPage";
import { PlannerPage } from "./pages/PlannerPage";
import { ProfilePage } from "./pages/ProfilePage";
import { QuizPage } from "./pages/QuizPage";
import { TutorPage } from "./pages/TutorPage";
import type { AppView } from "./types/nexora";

function NexoraAppContent() {
  const [currentView, setCurrentView] = useState<AppView>("landing");
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: { aiConfigured?: boolean }) => {
        if (active) setAiConfigured(Boolean(data.aiConfigured));
      })
      .catch(() => {
        if (active) setAiConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (currentView === "landing") {
    return (
      <LandingPage
        onEnterWorkspace={(targetView) => handleNavigate(targetView ?? "dashboard")}
      />
    );
  }

  return (
    <AppShell
      currentView={currentView}
      onNavigate={handleNavigate}
      aiConfigured={aiConfigured}
    >
      {currentView === "dashboard" && <DashboardPage onNavigate={handleNavigate} />}
      {currentView === "tutor" && <TutorPage aiConfigured={aiConfigured} />}
      {currentView === "dsa" && <DsaVisualizerPage />}
      {currentView === "practice" && <CodingArenaPage aiConfigured={aiConfigured} />}
      {currentView === "paths" && <LearningPathsPage onNavigate={handleNavigate} />}
      {currentView === "quiz" && (
        <QuizPage aiConfigured={aiConfigured} onNavigate={handleNavigate} />
      )}
      {currentView === "analytics" && <AnalyticsPage onNavigate={handleNavigate} />}
      {currentView === "planner" && <PlannerPage />}
      {currentView === "profile" && <ProfilePage />}
    </AppShell>
  );
}

export default function App() {
  return (
    <LearningProvider>
      <NexoraAppContent />
    </LearningProvider>
  );
}
