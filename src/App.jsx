import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import { DashboardHome, Practice, Assessments, Resources, Profile } from './pages/Dashboard';
import TestChecklist from './pages/TestChecklist';
import ShipLocked from './pages/ShipLocked';
import ProofPage from './pages/ProofPage';
import ResumeBuilderLayout from './layouts/ResumeBuilderLayout';
import Step01Problem from './pages/resume-builder/Step01Problem';
import Step02Market from './pages/resume-builder/Step02Market';
import Step03Architecture from './pages/resume-builder/Step03Architecture';
import Step04HLD from './pages/resume-builder/Step04HLD';
import Step05LLD from './pages/resume-builder/Step05LLD';
import Step06Build from './pages/resume-builder/Step06Build';
import Step07Test from './pages/resume-builder/Step07Test';
import Step08Ship from './pages/resume-builder/Step08Ship';
import ProofPageRB from './pages/resume-builder/ProofPageRB';

// Resume App Components
import ResumeLayout from './components/resume-app/ResumeLayout';
import ResumeHome from './pages/resume-app/ResumeHome';
import ResumeBuilder from './pages/resume-app/ResumeBuilder';
import ResumePreviewPage from './pages/resume-app/ResumePreviewPage';
import ResumeProof from './pages/resume-app/ResumeProof';

function App() {
    return (
        <BrowserRouter basename="/job2-final/">
            <Routes>
                <Route path="/" element={<LandingPage />} />

                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<DashboardHome />} />
                    <Route path="practice" element={<Practice />} />
                    <Route path="assessments" element={<Assessments />} />
                    <Route path="resources" element={<Resources />} />
                    <Route path="profile" element={<Profile />} />
                </Route>

                <Route path="/prp/07-test" element={<TestChecklist />} />
                <Route path="/prp/08-ship" element={<ShipLocked />} />
                <Route path="/prp/proof" element={<ProofPage />} />

                {/* Resume Builder Track */}
                <Route path="/rb" element={<ResumeBuilderLayout />}>
                    <Route index element={<Navigate to="01-problem" replace />} />
                    <Route path="01-problem" element={<Step01Problem />} />
                    <Route path="02-market" element={<Step02Market />} />
                    <Route path="03-architecture" element={<Step03Architecture />} />
                    <Route path="04-hld" element={<Step04HLD />} />
                    <Route path="05-lld" element={<Step05LLD />} />
                    <Route path="06-build" element={<Step06Build />} />
                    <Route path="07-test" element={<Step07Test />} />
                    <Route path="08-ship" element={<Step08Ship />} />
                    <Route path="proof" element={<ProofPageRB />} />
                </Route>

                {/* AI Resume Builder Webapp */}
                <Route element={<ResumeLayout />}>
                    <Route path="/resume" element={<ResumeHome />} />
                    <Route path="/builder" element={<ResumeBuilder />} />
                    <Route path="/preview" element={<ResumePreviewPage />} />
                    <Route path="/proof" element={<ResumeProof />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
