import React from 'react';

const ResumePreviewShell = ({ content, template = 'modern' }) => {
    // Fail-safe data
    const data = content || {
        personal: {}, summary: "", experience: [], education: [], projects: [], skills: ""
    };

    const hasPersonal = data.personal && (data.personal.name || data.personal.email || data.personal.phone);
    const hasSummary = data.summary && data.summary.trim().length > 0;
    const hasExperience = data.experience && data.experience.length > 0;
    const hasProjects = data.projects && data.projects.length > 0;
    const hasEducation = data.education && data.education.length > 0;
    const hasSkills = data.skills && data.skills.trim().length > 0;

    // --- TEMPLATE VARIATIONS ---

    // 1. MODERN (Current Default)
    // Left aligned headers, bold dividers, sans-serif
    if (template === 'modern') {
        return (
            <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] mx-auto p-[20mm] text-slate-900 font-sans print:shadow-none print:w-full print:mx-0 print:p-[20mm]" style={{ transformOrigin: 'top center' }}>
                {/* Header */}
                {hasPersonal && (
                    <div className="border-b-4 border-slate-900 pb-6 mb-8 text-left">
                        <h1 className="text-5xl font-black tracking-tight mb-3 uppercase">{data.personal.name}</h1>
                        <div className="text-sm font-medium text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                            {data.personal.email && <span>{data.personal.email}</span>}
                            {data.personal.phone && <span>{data.personal.phone}</span>}
                            {data.personal.location && <span>{data.personal.location}</span>}
                            {data.personal.links && <span className="text-slate-500 border-l border-slate-300 pl-4">{data.personal.links}</span>}
                        </div>
                    </div>
                )}

                {/* Content Sections */}
                <div className="space-y-7">
                    {hasSummary && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-950 mb-3">Professional Summary</h2>
                            <p className="text-sm leading-relaxed text-slate-700">{data.summary}</p>
                        </section>
                    )}

                    {hasExperience && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-950 mb-4 border-b border-slate-200 pb-2">Experience</h2>
                            <div className="space-y-5">
                                {data.experience.map((exp, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-lg text-slate-900">{exp.role}</h3>
                                            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap ml-4">{exp.duration}</span>
                                        </div>
                                        <div className="text-sm font-semibold text-slate-700 mb-2">{exp.company}</div>
                                        <div className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                                            {exp.description}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {hasProjects && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-950 mb-4 border-b border-slate-200 pb-2">Projects</h2>
                            <div className="space-y-4">
                                {data.projects.map((proj, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-base text-slate-900">{proj.name}</h3>
                                            {proj.link && <span className="text-xs text-slate-500">{proj.link}</span>}
                                        </div>
                                        <p className="text-sm text-slate-700 leading-relaxed">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {hasEducation && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-950 mb-3 border-b border-slate-200 pb-2">Education</h2>
                            <div className="space-y-2">
                                {data.education.map((edu, idx) => (
                                    <div key={idx} className="flex justify-between items-baseline">
                                        <div>
                                            <h3 className="font-bold text-sm text-slate-900">{edu.school}</h3>
                                            <p className="text-sm text-slate-600">{edu.degree}</p>
                                        </div>
                                        <span className="text-xs font-medium text-slate-500">{edu.year}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {hasSkills && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-950 mb-3 border-b border-slate-200 pb-2">Skills</h2>
                            <p className="text-sm leading-relaxed text-slate-800">{data.skills}</p>
                        </section>
                    )}
                </div>
            </div>
        )
    }

    // 2. CLASSIC
    // Serif font, Centered Header, Traditional sizing, Italic subtitles
    if (template === 'classic') {
        return (
            <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] mx-auto p-[25mm] text-slate-900 font-serif print:shadow-none print:w-full print:mx-0 print:p-[25mm]" style={{ transformOrigin: 'top center' }}>
                {/* Header */}
                {hasPersonal && (
                    <div className="text-center border-b border-slate-900 pb-6 mb-8">
                        <h1 className="text-3xl font-bold tracking-wide mb-3">{data.personal.name}</h1>
                        <div className="text-sm text-slate-700 flex flex-wrap justify-center gap-x-3 italic">
                            {data.personal.email && <span>{data.personal.email}</span>}
                            {data.personal.phone && <span>• {data.personal.phone}</span>}
                            {data.personal.location && <span>• {data.personal.location}</span>}
                        </div>
                        {data.personal.links && <div className="text-sm text-slate-600 mt-1">{data.personal.links}</div>}
                    </div>
                )}

                <div className="space-y-6">
                    {hasSummary && (
                        <div className="mb-6">
                            <h2 className="text-base font-bold uppercase border-b border-slate-400 pb-1 mb-3 text-center tracking-widest">Profile</h2>
                            <p className="text-sm leading-relaxed text-justify">{data.summary}</p>
                        </div>
                    )}

                    {hasExperience && (
                        <div className="mb-6">
                            <h2 className="text-base font-bold uppercase border-b border-slate-400 pb-1 mb-3 text-center tracking-widest">Professional Experience</h2>
                            <div className="space-y-5">
                                {data.experience.map((exp, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-base">{exp.company}</h3>
                                            <span className="text-sm italic">{exp.duration}</span>
                                        </div>
                                        <div className="text-sm font-semibold italic mb-2">{exp.role}</div>
                                        <div className="text-sm whitespace-pre-line leading-relaxed pl-4">
                                            {exp.description}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {hasProjects && (
                        <div className="mb-6">
                            <h2 className="text-base font-bold uppercase border-b border-slate-400 pb-1 mb-3 text-center tracking-widest">Key Projects</h2>
                            <div className="space-y-4">
                                {data.projects.map((proj, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between items-baseline">
                                            <h3 className="font-bold text-sm">{proj.name}</h3>
                                            {proj.link && <span className="text-xs italic text-slate-600">{proj.link}</span>}
                                        </div>
                                        <p className="text-sm mt-1 pl-4">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {hasEducation && (
                        <div className="mb-6">
                            <h2 className="text-base font-bold uppercase border-b border-slate-400 pb-1 mb-3 text-center tracking-widest">Education</h2>
                            <div className="space-y-2 pl-4">
                                {data.education.map((edu, idx) => (
                                    <div key={idx} className="flex justify-between items-baseline">
                                        <div>
                                            <h3 className="font-bold text-sm">{edu.school}</h3>
                                            <p className="text-sm italic">{edu.degree}</p>
                                        </div>
                                        <span className="text-sm">{edu.year}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {hasSkills && (
                        <div>
                            <h2 className="text-base font-bold uppercase border-b border-slate-400 pb-1 mb-3 text-center tracking-widest">Technical Skills</h2>
                            <p className="text-sm leading-relaxed text-center">{data.skills}</p>
                        </div>
                    )}
                </div>
            </div>
        )
    }

    // 3. MINIMAL
    // Clean sans-serif, No heavy borders, subtle spacing, very airy
    // Default fallback if unknown template
    return (
        <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] mx-auto p-[20mm] text-slate-700 font-sans print:shadow-none print:w-full print:mx-0 print:p-[20mm]" style={{ transformOrigin: 'top center' }}>
            {/* Header */}
            {hasPersonal && (
                <div className="mb-12">
                    <h1 className="text-4xl font-light text-slate-900 tracking-tight mb-2">{data.personal.name}</h1>
                    <div className="text-sm font-light text-slate-500 flex flex-wrap gap-4">
                        {data.personal.email && <span>{data.personal.email}</span>}
                        {data.personal.phone && <span>{data.personal.phone}</span>}
                        {data.personal.location && <span>{data.personal.location}</span>}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-[120px_1fr] gap-8">
                {/* Labels Column / Content Column Layout */}

                {hasSummary && (
                    <>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">Hello</h2>
                        <div className="text-sm leading-relaxed text-slate-600 mb-6">
                            {data.summary}
                        </div>
                    </>
                )}

                {hasExperience && (
                    <>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">Work</h2>
                        <div className="space-y-8 mb-4">
                            {data.experience.map((exp, idx) => (
                                <div key={idx}>
                                    <div className="mb-1">
                                        <h3 className="font-semibold text-slate-900">{exp.role}</h3>
                                        <div className="text-xs text-slate-400">{exp.company} / {exp.duration}</div>
                                    </div>
                                    <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                                        {exp.description}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {hasProjects && (
                    <>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">Projects</h2>
                        <div className="space-y-6 mb-4">
                            {data.projects.map((proj, idx) => (
                                <div key={idx}>
                                    <div className="mb-1">
                                        <h3 className="font-semibold text-slate-900">{proj.name}</h3>
                                        {proj.link && <div className="text-xs text-slate-400">{proj.link}</div>}
                                    </div>
                                    <p className="text-sm text-slate-600">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {hasEducation && (
                    <>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">Education</h2>
                        <div className="space-y-4 mb-4">
                            {data.education.map((edu, idx) => (
                                <div key={idx}>
                                    <h3 className="font-semibold text-slate-900 text-sm">{edu.school}</h3>
                                    <div className="text-xs text-slate-500">{edu.degree}</div>
                                    <div className="text-xs text-slate-400">{edu.year}</div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {hasSkills && (
                    <>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">Skills</h2>
                        <div className="text-sm leading-relaxed text-slate-600">
                            {data.skills}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ResumePreviewShell;
