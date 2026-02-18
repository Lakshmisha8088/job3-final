import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Rocket } from 'lucide-react';
import BuildPanel from '../components/resume-builder/BuildPanel';
import { STEPS, getArtifact, getMaxStep } from '../utils/resumeBuilderStorage';

const ResumeBuilderLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [isStepComplete, setIsStepComplete] = useState(false);

    // Identify current step from URL
    useEffect(() => {
        const path = location.pathname.split('/').pop();
        const index = STEPS.findIndex(s => s.id === path);
        if (index !== -1) {
            setCurrentStepIndex(index);
            // Check if this step already has an artifact
            const artifact = getArtifact(STEPS[index].id);
            setIsStepComplete(!!artifact);
        }
    }, [location]);

    const handleNext = () => {
        if (currentStepIndex < STEPS.length - 1) {
            navigate(`/rb/${STEPS[currentStepIndex + 1].id}`);
        } else {
            navigate('/rb/proof');
        }
    };

    const handleBack = () => {
        if (currentStepIndex > 0) {
            navigate(`/rb/${STEPS[currentStepIndex - 1].id}`);
        }
    };

    const onArtifactSaved = () => {
        setIsStepComplete(true);
    };

    const currentStep = STEPS[currentStepIndex] || STEPS[0];
    const isLastStep = currentStepIndex === STEPS.length - 1;

    return (
        <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
            {/* Top Bar */}
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10">
                <div className="flex items-center gap-4">
                    <Link to="/dashboard" className="font-bold text-xl text-slate-900 tracking-tight hover:text-indigo-600 transition-colors">
                        AI Resume Builder
                    </Link>
                    <div className="h-6 w-px bg-slate-200"></div>
                    <div className="flex items-center gap-2 text-sm">
                        <span className="font-medium text-slate-500">Project 3</span>
                        <ChevronRight size={14} className="text-slate-400" />
                        <span className="font-medium text-slate-900">
                            Step {currentStep.number} of {STEPS.length}: {currentStep.label}
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-full border border-indigo-100">
                        Build Track
                    </div>
                </div>
            </header>

            {/* Main Workspace */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left: Content (70%) */}
                <div className="w-[70%] flex flex-col overflow-hidden">
                    <main className="flex-1 overflow-y-auto p-8 scroll-smooth">
                        <div className="max-w-4xl mx-auto">
                            <Outlet />
                        </div>
                    </main>

                    {/* Proof Footer */}
                    <footer className="h-20 bg-white border-t border-slate-200 px-8 flex items-center justify-between shrink-0">
                        <button
                            onClick={handleBack}
                            disabled={currentStepIndex === 0}
                            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 disabled:opacity-30 disabled:hover:text-slate-500 font-medium transition-colors"
                        >
                            <ChevronLeft size={20} />
                            Back
                        </button>

                        <div className="flex items-center gap-4">
                            <div className="text-sm text-slate-500 hidden md:block">
                                {isStepComplete ? "Step completed" : "Complete the step to proceed"}
                            </div>
                            <button
                                onClick={handleNext}
                                disabled={!isStepComplete}
                                className={`
                                    px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all shadow-sm
                                    ${!isStepComplete
                                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                        : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md hover:-translate-y-0.5'
                                    }
                                `}
                            >
                                {isLastStep ? 'Finish & Proof' : 'Next Step'}
                                {isLastStep ? <Rocket size={18} /> : <ChevronRight size={18} />}
                            </button>
                        </div>
                    </footer>
                </div>

                {/* Right: Build Panel (30%) */}
                <div className="w-[30%] h-full">
                    <BuildPanel
                        stepId={currentStep.id}
                        onArtifactSave={onArtifactSaved}
                    />
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilderLayout;
