import React, { useEffect, useState } from 'react';
import ResumePreviewShell from '../../components/resume-app/ResumePreviewShell';
import { Link } from 'react-router-dom';
import { PenLine, Download } from 'lucide-react';

const ResumePreviewPage = () => {
    const [resumeData, setResumeData] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('ai_resume_data');
        if (saved) setResumeData(JSON.parse(saved));
    }, []);

    if (!resumeData) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
                <p className="text-slate-500 mb-4">No resume data found.</p>
                <Link to="/builder" className="text-indigo-600 font-medium hover:underline">Go to Builder</Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-100 py-12 flex flex-col items-center gap-8">
            <div className="flex gap-4">
                <Link to="/builder" className="flex items-center gap-2 px-6 py-2 bg-white rounded-full shadow-sm text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                    <PenLine size={18} />
                    Edit Content
                </Link>
                <button disabled className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-full shadow-sm font-medium opacity-50 cursor-not-allowed">
                    <Download size={18} />
                    Download PDF (Coming Soon)
                </button>
            </div>

            <div className="shadow-2xl">
                <ResumePreviewShell content={resumeData} />
            </div>
        </div>
    );
};

export default ResumePreviewPage;
