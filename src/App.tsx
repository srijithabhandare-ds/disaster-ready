import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { CalmModeProvider } from './hooks/useCalmMode';
import { JudgeDemoProvider } from './hooks/useJudgeDemo';
import { JudgeDemoTour } from './components/demo/JudgeDemoTour';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/About/AboutPage';
import { EmergencyGuidePage } from './pages/EmergencyHelp/EmergencyGuidePage';
import { EmergencyHelpPage } from './pages/EmergencyHelp/EmergencyHelpPage';
import { HomePage } from './pages/Home/HomePage';
import { RegionalSafetyPage } from './pages/RegionalSafety/RegionalSafetyPage';
import { SafetyLibraryPage } from './pages/SafetyLibrary/SafetyLibraryPage';
import { SimulationRunnerPage } from './pages/Simulations/SimulationRunnerPage';
import { SimulationsCentrePage } from './pages/Simulations/SimulationsCentrePage';

function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold text-[#101B2D]">Page not found</h1>
      <p className="mt-3 text-base text-[#475569]">
        Return to Disaster Ready Home or open the Emergency Help Centre.
      </p>
      <div className="mt-6 flex items-center justify-center gap-4">
        <Link
          to="/"
          className="rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#17243A]"
        >
          Go Home
        </Link>
        <Link
          to="/emergency-help"
          className="rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#101B2D] hover:bg-[#F5F7FA]"
        >
          Emergency Help
        </Link>
      </div>
    </div>
  );
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: unknown) {
    return {
      hasError: true,
      errorMessage: error instanceof Error ? error.message : 'Unexpected application error',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F7FA] text-[#101B2D] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl bg-white border border-[#CBD5E1] p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5484D]">
              DISASTER READY · Recovery View
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#101B2D]">
              Something interrupted the page display
            </h1>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              {this.state.errorMessage}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#17243A] cursor-pointer"
              >
                Reload Home
              </button>
              <a
                href="tel:112"
                className="rounded-lg bg-[#E5484D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C9373C]"
              >
                Emergency 112
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <CalmModeProvider>
        <BrowserRouter>
          <JudgeDemoProvider>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/emergency-help" element={<EmergencyHelpPage />} />
                <Route path="/emergency-help/:slug" element={<EmergencyGuidePage />} />
                <Route path="/simulations" element={<SimulationsCentrePage />} />
                <Route path="/simulations/:id" element={<SimulationRunnerPage />} />
                <Route path="/safety-library" element={<SafetyLibraryPage />} />
                <Route path="/regional-safety" element={<RegionalSafetyPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
            <JudgeDemoTour />
          </JudgeDemoProvider>
        </BrowserRouter>
      </CalmModeProvider>
    </AppErrorBoundary>
  );
}
