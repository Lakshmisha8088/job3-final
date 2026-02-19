import React, { useState, useEffect } from 'react';
import ResumeForm from '../../components/resume-app/ResumeForm';
import ResumePreviewShell from '../../components/resume-app/ResumePreviewShell';
import ResumeScoreCard from '../../components/resume-app/ResumeScoreCard';
import { calculateScore } from '../../utils/resumeScoring';
import { LayoutTemplate, AlignCenter, Type } from 'lucide-react';

const ResumeBuilder = () => {
    // Resume Data State
    const [resumeData, setResumeData] = useState(() => {
        const defaultState = {
            personal: { name: "", email: "", phone: "", location: "", links: "" },
            summary: "",
            experience: [],
            education: [],
            projects: [],
            skills: { technical: [], soft: [], tools: [] }
        };

        const saved = localStorage.getItem('resumeBuilderData');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);

                // Handle legacy skills string migration if needed
                let parsedSkills = parsed.skills;
                if (typeof parsedSkills === 'string') {
                    // Simple migration: put string into technical array split by comma if desperate, 
                    // or just reset to empty object to avoid crash. Let's reset for now or try to migrate.
                    // We'll reset to default object to be safe.
                    parsedSkills = { technical: [], soft: [], tools: [] };
                }

                return {
                    ...defaultState,
                    ...parsed,
                    // Ensure nested objects/arrays exist even if saved data is partial
                    personal: { ...defaultState.personal, ...(parsed.personal || {}) },
                    projects: Array.isArray(parsed.projects) ? parsed.projects : [], // Critical fix
                    skills: (typeof parsedSkills === 'object' && !Array.isArray(parsedSkills))
                        ? { ...defaultState.skills, ...parsedSkills }
                        : defaultState.skills
                };
            } catch (e) {
                console.error("Failed to parse resume data", e);
                return defaultState;
            }
        }
        return defaultState;
    });

    // Template State
    const [template, setTemplate] = useState(() => {
        const savedConfig = localStorage.getItem('resumeConfig');
        return savedConfig ? JSON.parse(savedConfig).template : 'modern';
    });

    const [scoringResult, setScoringResult] = useState({ score: 0, suggestions: [] });

    useEffect(() => {
        // Auto-save Data
        localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));

        // Auto-save Config
        localStorage.setItem('resumeConfig', JSON.stringify({ template }));

        // Real-time Scoring
        const result = calculateScore(resumeData);
        setScoringResult(result);

    }, [resumeData, template]);

    return (
        <div className="h-[calc(100vh-64px)] flex overflow-hidden">
            {/* Left: Form (Scrollable) */}
            <div className="w-1/2 h-full overflow-y-auto border-r border-slate-200 bg-white">
                <div className="max-w-3xl mx-auto p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900">Content Editor</h2>
                        <p className="text-slate-500">Fill in your details to boost your score.</p>
                    </div>

                    <ResumeScoreCard
                        score={scoringResult.score}
                        suggestions={scoringResult.suggestions}
                    />

                    <ResumeForm data={resumeData} setData={setResumeData} />
                </div>
            </div>

            {/* Right: Preview (Scrollable or Sticky) */}
            <div className="w-1/2 h-full bg-slate-100 flex flex-col">
                {/* Template Selector Toolbar */}
                <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-center gap-2 px-4 shadow-sm z-10 shrink-0">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">Template</span>
                    <button
                        onClick={() => setTemplate('modern')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${template === 'modern' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                    >
                        <LayoutTemplate size={16} />
                        Modern
                    </button>
                    <button
                        onClick={() => setTemplate('classic')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${template === 'classic' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                    >
                        <AlignCenter size={16} />
                        Classic
                    </button>
                    <button
                        onClick={() => setTemplate('minimal')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${template === 'minimal' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
                    >
                        <Type size={16} />
                        Minimal
                    </button>
                </div>

                {/* Preview Area */}
                <div className="flex-1 overflow-y-auto p-8 flex justify-center bg-slate-100/50 backdrop-blur-sm">
                    <div className="origin-top scale-[0.65] md:scale-[0.8] xl:scale-100 transition-transform duration-300">
                        <ResumePreviewShell content={resumeData} template={template} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
