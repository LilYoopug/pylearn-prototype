import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Learn from "./features/Learn/LearnPage";
import LessonPage from "./features/Lesson/LessonPage";
import ModuleExamPage from "./features/Lesson/ModuleExamPage";
import MateriPage from "./features/Materi/MateriPage";
import MateriReaderPage from "./features/Materi/MateriReaderPage";
import OnboardingPage from "./features/Onboarding/OnboardingPage";
import SettingsPage from "./features/Settings/SettingsPage";
import { useStore } from "./store/store";

export default function App() {
  const { pathname } = useLocation();
  const { onboarded } = useStore();

  useEffect(() => {
    if (pathname !== "/") scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {!onboarded ? (
        <>
          <Route index element={<OnboardingPage />} />
          <Route path="onboarding" element={<OnboardingPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
      ) : (
        <>
          <Route element={<Layout />}>
            <Route index element={<Learn />} />
            <Route path="materi" element={<MateriPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="lesson/:id" element={<LessonPage />} />
          <Route path="exam/:unitId" element={<ModuleExamPage />} />
          <Route path="materi/:id" element={<MateriReaderPage />} />
          <Route path="onboarding" element={<OnboardingPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
      )}
    </Routes>
  );
}
