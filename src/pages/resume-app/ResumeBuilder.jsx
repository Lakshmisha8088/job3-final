import React, { useState, useEffect } from 'react';
import ResumeForm from '../../components/resume-app/ResumeForm';
import ResumePreviewShell from '../../components/resume-app/ResumePreviewShell';

const ResumeBuilder = () => {
    // Initial State Structure
    const [resumeData, setResumeData] = useState(() => {
        const saved = localStorage.getItem('ai_resume_data');
        return saved ? JSON.parse(saved) : {
            personal: { name: "", email: "", phone: "", location: "", links: "" },
            summary: "",
            experience: [],
            education: [],
            projects: [],
            skills: ""
        };
    });

    useEffect(() => {
        localStorage.setItem('ai_resume_data', JSON.stringify(resumeData));
    }, [resumeData]);

    return (
        <div className="h-[calc(100vh-64px)] flex overflow-hidden">
            {/* Left: Form (Scrollable) */}
            <div className="w-1/2 h-full overflow-y-auto border-r border-slate-200 bg-white">
                <div className="max-w-3xl mx-auto p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900">Content Editor</h2>
                        <p className="text-slate-500">Fill in your details below.</p>
                    </div>
                    <ResumeForm data={resumeData} setData={setResumeData} />
                </div>
            </div>

            {/* Right: Preview (Scrollable or Sticky) */}
            <div className="w-1/2 h-full bg-slate-100 overflow-y-auto p-8 flex justify-center">
                <div className="origin-top scale-[0.65] md:scale-[0.8] xl:scale-100 transition-transform duration-300">
                    <ResumePreviewShell content={resumeData} />
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
