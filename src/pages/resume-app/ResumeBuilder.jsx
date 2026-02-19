import React, { useState, useEffect } from 'react';
import ResumeForm from '../../components/resume-app/ResumeForm';
import ResumePreviewShell from '../../components/resume-app/ResumePreviewShell';
import ResumeScoreCard from '../../components/resume-app/ResumeScoreCard';
import { calculateScore } from '../../utils/resumeScoring';
import { LayoutTemplate, Download, Check, Palette } from 'lucide-react';

const THEMES = [
    { id: 'teal', label: 'Teal', color: 'hsl(168, 60%, 40%)', hex: '#29a38f' },
    { id: 'navy', label: 'Navy', color: 'hsl(220, 60%, 35%)', hex: '#23448d' },
    { id: 'burgundy', label: 'Burgundy', color: 'hsl(345, 60%, 35%)', hex: '#8f2349' },
    { id: 'forest', label: 'Forest', color: 'hsl(150, 50%, 30%)', hex: '#26734d' },
    { id: 'charcoal', label: 'Charcoal', color: 'hsl(0, 0%, 25%)', hex: '#404040' }
];

const TEMPLATES = [
    { id: 'classic', label: 'Classic', desc: 'Serif, Traditional' },
    { id: 'modern', label: 'Modern', desc: 'Clean, Sidebar' },
    { id: 'minimal', label: 'Minimal', desc: 'Simple, Airy' }
];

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
                    parsedSkills = { technical: [], soft: [], tools: [] };
                }

                return {
                    ...defaultState,
                    ...parsed,
                    personal: { ...defaultState.personal, ...(parsed.personal || {}) },
                    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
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

    // Configuration State (Template & Color)
    const [config, setConfig] = useState(() => {
        const savedConfig = localStorage.getItem('resumeConfig');
        if (savedConfig) {
            const parsed = JSON.parse(savedConfig);
            return {
                template: parsed.template || 'modern',
                color: parsed.color || THEMES[0].color
            };
        }
        return { template: 'modern', color: THEMES[0].color };
    });

    const [scoringResult, setScoringResult] = useState({ score: 0, suggestions: [] });
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        // Auto-save Data
        localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));

        // Auto-save Config
        localStorage.setItem('resumeConfig', JSON.stringify(config));

        // Real-time Scoring
        const result = calculateScore(resumeData);
        setScoringResult(result);

    }, [resumeData, config]);

    const handleDownload = () => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <div className="h-[calc(100vh-64px)] flex overflow-hidden bg-slate-100 relative">
            {/* Toast Notification */}
            {showToast && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-2 fade-in duration-300">
                    <div className="bg-slate-900 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-3">
                        <Check size={18} className="text-emerald-400" />
                        <span className="font-medium text-sm">PDF export ready! Check your downloads.</span>
                    </div>
                </div>
            )}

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

            {/* Right: Preview (Scrollable) */}
            <div className="w-1/2 h-full flex flex-col">
                {/* Configuration Toolbar */}
                <div className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm z-10 space-y-4">

                    {/* Template Picker */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <LayoutTemplate size={16} className="text-slate-400" />
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Template</span>
                        </div>
                        <div className="flex gap-4">
                            {TEMPLATES.map((t) => (
                                <button
                                    key={t.id}
                                    onClick={() => setConfig({ ...config, template: t.id })}
                                    className={`relative group w-28 rounded-lg overflow-hidden border-2 transition-all duration-200 text-left ${config.template === t.id ? 'border-indigo-600 ring-2 ring-indigo-100' : 'border-slate-200 hover:border-slate-300'}`}
                                >
                                    {/* Thumbnail Placeholder */}
                                    <div className={`h-16 w-full ${config.template === t.id ? 'bg-indigo-50' : 'bg-slate-50'} flex items-center justify-center`}>
                                        <div className="w-12 h-16 bg-white shadow-sm border border-slate-200 transform scale-75 origin-top mt-2" />
                                    </div>
                                    <div className="p-2 bg-white">
                                        <div className={`text-xs font-bold ${config.template === t.id ? 'text-indigo-700' : 'text-slate-700'}`}>{t.label}</div>
                                        <div className="text-[10px] text-slate-400 truncate">{t.desc}</div>
                                    </div>
                                    {config.template === t.id && (
                                        <div className="absolute top-1 right-1 bg-indigo-600 text-white rounded-full p-0.5">
                                            <Check size={10} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Picker & Download */}
                    <div className="flex justify-between items-end">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Palette size={16} className="text-slate-400" />
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Accent Color</span>
                            </div>
                            <div className="flex gap-3">
                                {THEMES.map((theme) => (
                                    <button
                                        key={theme.id}
                                        onClick={() => setConfig({ ...config, color: theme.color })}
                                        title={theme.label}
                                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${config.color === theme.color ? 'ring-2 ring-offset-2 ring-slate-400 border-white' : 'border-transparent'}`}
                                        style={{ backgroundColor: theme.color }}
                                    />
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleDownload}
                            className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-slate-200 flex items-center gap-2 transition-all hover:-translate-y-0.5"
                        >
                            <Download size={18} />
                            Download PDF
                        </button>
                    </div>
                </div>

                {/* Preview Area */}
                <div className="flex-1 overflow-y-auto p-8 flex justify-center bg-slate-100/50 backdrop-blur-sm">
                    <div className="origin-top scale-[0.65] md:scale-[0.8] xl:scale-100 transition-transform duration-300">
                        <ResumePreviewShell
                            content={resumeData}
                            template={config.template}
                            color={config.color}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
