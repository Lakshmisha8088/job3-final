import React, { useEffect, useState } from 'react';
import ResumePreviewShell from '../../components/resume-app/ResumePreviewShell';
import { Link } from 'react-router-dom';
import { PenLine, Printer, Copy, AlertTriangle } from 'lucide-react';
import { calculateScore } from '../../utils/resumeScoring';
import ResumeScoreCard from '../../components/resume-app/ResumeScoreCard';

const ResumePreviewPage = () => {
    const [resumeData, setResumeData] = useState(null);
    const [template, setTemplate] = useState('modern');
    const [showValidationWarning, setShowValidationWarning] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);
    const [scoringResult, setScoringResult] = useState({ score: 0, suggestions: [] });

    useEffect(() => {
        // Load Data
        const savedData = localStorage.getItem('resumeBuilderData');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            setResumeData(parsed);
            setScoringResult(calculateScore(parsed));
        }

        // Load Template
        const savedConfig = localStorage.getItem('resumeConfig');
        if (savedConfig) setTemplate(JSON.parse(savedConfig).template);
    }, []);

    const validateResume = () => {
        if (!resumeData) return false;
        const hasName = resumeData.personal?.name?.trim().length > 0;
        const hasWork = resumeData.experience?.length > 0;
        const hasProjects = resumeData.projects?.length > 0;

        if (!hasName || (!hasWork && !hasProjects)) {
            setShowValidationWarning(true);
            setTimeout(() => setShowValidationWarning(false), 5000);
            return false; // Result only implies warning shown, doesn't block
        }
        return true;
    };

    const handlePrint = () => {
        validateResume(); // Show warning if needed, but continue
        window.print();
    };

    const handleCopyText = () => {
        if (!resumeData) return;
        validateResume();

        const { personal, summary, experience, education, projects, skills } = resumeData;

        let text = `${personal.name || "NAME"}\n${personal.email || ""} | ${personal.phone || ""} | ${personal.location || ""}\n${personal.links || ""}\n\n`;

        if (summary) text += `SUMMARY\n${summary}\n\n`;

        if (experience?.length) {
            text += `EXPERIENCE\n`;
            experience.forEach(exp => {
                text += `${exp.role} at ${exp.company} (${exp.duration})\n${exp.description}\n\n`;
            });
        }

        if (projects?.length) {
            text += `PROJECTS\n`;
            projects.forEach(proj => {
                text += `${proj.name} - ${proj.link}\n${proj.description}\n\n`;
            });
        }

        if (education?.length) {
            text += `EDUCATION\n`;
            education.forEach(edu => {
                text += `${edu.school} - ${edu.degree} (${edu.year})\n`;
            });
            text += `\n`;
        }

        if (skills) text += `SKILLS\n${skills}`;

        navigator.clipboard.writeText(text).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        });
    };

    if (!resumeData) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
                <p className="text-slate-500 mb-4">No resume data found.</p>
                <Link to="/builder" className="text-indigo-600 font-medium hover:underline">Go to Builder</Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-100 py-12 flex flex-col items-center gap-8 print:bg-white print:p-0 print:block">
            {/* Toolbar - Hidden on Print */}
            <div className="flex gap-4 print:hidden items-center flex-wrap justify-center">
                <Link to="/builder" className="flex items-center gap-2 px-6 py-2 bg-white rounded-full shadow-sm text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                    <PenLine size={18} />
                    Edit Content
                </Link>

                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-full shadow-sm font-medium hover:bg-slate-800 transition-colors"
                >
                    <Printer size={18} />
                    Print / Save as PDF
                </button>

                <button
                    onClick={handleCopyText}
                    className="flex items-center gap-2 px-6 py-2 bg-white rounded-full shadow-sm text-slate-700 font-medium hover:bg-slate-50 transition-colors relative"
                >
                    <Copy size={18} />
                    {copySuccess ? "Copied!" : "Copy Text"}
                </button>
            </div>

            {/* Validation Warning Toast */}
            {showValidationWarning && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-amber-50 border border-amber-200 text-amber-800 px-6 py-3 rounded-full shadow-lg flex items-center gap-3 animate-in slide-in-from-top-4 z-50 print:hidden">
                    <AlertTriangle size={20} />
                    <span className="font-medium">Your resume may look incomplete. (Name or Experience missing)</span>
                </div>
            )}

            {/* Score Card (Web Only) */}
            <div className="w-[210mm] print:hidden">
                <ResumeScoreCard score={scoringResult.score} suggestions={scoringResult.suggestions} />
            </div>

            {/* Preview Container - Print Styles applied via index.css and classes */}
            <div className="shadow-2xl print:shadow-none print:w-full print:absolute print:top-0 print:left-0 print:m-0">
                <ResumePreviewShell content={resumeData} template={template} />
            </div>
        </div>
    );
};

export default ResumePreviewPage;
