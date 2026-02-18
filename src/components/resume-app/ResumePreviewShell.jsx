import React from 'react';

const ResumePreviewShell = ({ content }) => {
    // Use provided content or fallback to empty state structure to avoid crashes
    const data = content || {
        personal: {}, summary: "", experience: [], education: [], projects: [], skills: ""
    };

    const hasPersonal = data.personal && (data.personal.name || data.personal.email || data.personal.phone);
    const hasSummary = data.summary && data.summary.trim().length > 0;
    const hasExperience = data.experience && data.experience.length > 0;
    const hasProjects = data.projects && data.projects.length > 0;
    const hasEducation = data.education && data.education.length > 0;
    const hasSkills = data.skills && data.skills.trim().length > 0;

    return (
        <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] mx-auto p-[20mm] text-slate-900 font-serif" style={{ transformOrigin: 'top center' }}>
            {/* Header */}
            {hasPersonal && (
                <div className="text-center border-b-2 border-slate-900 pb-6 mb-6">
                    <h1 className="text-4xl font-bold uppercase tracking-wider mb-2 font-sans">{data.personal.name}</h1>
                    <div className="text-sm font-medium text-slate-600 flex flex-wrap justify-center gap-3 font-sans">
                        {data.personal.email && <span>{data.personal.email}</span>}
                        {data.personal.phone && <span>• {data.personal.phone}</span>}
                        {data.personal.location && <span>• {data.personal.location}</span>}
                    </div>
                    {data.personal.links && <div className="text-sm text-slate-500 mt-1 font-sans">{data.personal.links}</div>}
                </div>
            )}

            {/* Summary */}
            {hasSummary && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-2 text-slate-700 font-sans">Summary</h2>
                    <p className="text-sm leading-relaxed text-slate-800">{data.summary}</p>
                </div>
            )}

            {/* Experience */}
            {hasExperience && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700 font-sans">Experience</h2>
                    <div className="space-y-4">
                        {data.experience.map((exp, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-base">{exp.role}</h3>
                                    <span className="text-xs font-medium text-slate-500 font-sans">{exp.duration}</span>
                                </div>
                                <div className="text-sm font-semibold text-slate-700 mb-1">{exp.company}</div>
                                <div className="text-sm text-slate-600 whitespace-pre-line leading-relaxed pl-2 border-l-2 border-slate-100">
                                    {exp.description}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Projects */}
            {hasProjects && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700 font-sans">Projects</h2>
                    <div className="space-y-3">
                        {data.projects.map((proj, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-sm">{proj.name}</h3>
                                    {proj.link && <span className="text-xs text-slate-500 font-sans">{proj.link}</span>}
                                </div>
                                <p className="text-sm text-slate-600 mt-1">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Education */}
            {hasEducation && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700 font-sans">Education</h2>
                    <div className="space-y-2">
                        {data.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between items-baseline">
                                <div>
                                    <h3 className="font-bold text-sm">{edu.school}</h3>
                                    <p className="text-sm text-slate-600">{edu.degree}</p>
                                </div>
                                <span className="text-xs font-medium text-slate-500 font-sans">{edu.year}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Skills */}
            {hasSkills && (
                <div>
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700 font-sans">Skills</h2>
                    <p className="text-sm leading-relaxed text-slate-800">{data.skills}</p>
                </div>
            )}
        </div>
    );
};

export default ResumePreviewShell;
