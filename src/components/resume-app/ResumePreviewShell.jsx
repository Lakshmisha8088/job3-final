import React from 'react';

const ResumePreviewShell = ({ content }) => {
    // Default placeholder content if none provided
    const data = content || {
        personal: {
            name: "YOUR NAME",
            email: "email@example.com",
            phone: "+1 234 567 8900",
            location: "City, Country",
            links: "linkedin.com/in/you | github.com/you"
        },
        summary: "Professional summary goes here. Briefly describe your experience, skills, and what you bring to the table. Keep it concise and impactful.",
        experience: [
            { id: 1, role: "Job Title", company: "Company Name", duration: "Jan 2023 - Present", description: "• Achieved X result by doing Y.\n• Led a team of Z developers.\n• Technologies used: React, Node.js." },
            { id: 2, role: "Previous Role", company: "Previous Company", duration: "Jan 2021 - Dec 2022", description: "• Developed feature A which increased engagement by B%.\n• Collaborated with cross-functional teams." }
        ],
        education: [
            { id: 1, degree: "Bachelor of Science in Computer Science", school: "University Name", year: "2020" }
        ],
        projects: [
            { id: 1, name: "Project Name", link: "github.com/project", description: "A brief description of the project and the tech stack used." }
        ],
        skills: "JavaScript, React, Node.js, Python, SQL, Git"
    };

    return (
        <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] mx-auto p-[20mm] text-slate-900" style={{ transformOrigin: 'top center' }}>
            {/* Header */}
            <div className="text-center border-b-2 border-slate-900 pb-6 mb-6">
                <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">{data.personal.name}</h1>
                <div className="text-sm font-medium text-slate-600 flex flex-wrap justify-center gap-3">
                    {data.personal.email && <span>{data.personal.email}</span>}
                    {data.personal.phone && <span>• {data.personal.phone}</span>}
                    {data.personal.location && <span>• {data.personal.location}</span>}
                </div>
                {data.personal.links && <div className="text-sm text-slate-500 mt-1">{data.personal.links}</div>}
            </div>

            {/* Summary */}
            {data.summary && (
                <div className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-2 text-slate-700">Summary</h2>
                    <p className="text-sm leading-relaxed text-slate-800">{data.summary}</p>
                </div>
            )}

            {/* Experience */}
            <div className="mb-6">
                <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700">Experience</h2>
                <div className="space-y-4">
                    {data.experience.map((exp, idx) => (
                        <div key={idx}>
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold text-base">{exp.role}</h3>
                                <span className="text-xs font-medium text-slate-500">{exp.duration}</span>
                            </div>
                            <div className="text-sm font-semibold text-slate-700 mb-1">{exp.company}</div>
                            <div className="text-sm text-slate-600 whitespace-pre-line leading-relaxed pl-2 border-l-2 border-slate-100">
                                {exp.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Projects */}
            <div className="mb-6">
                <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700">Projects</h2>
                <div className="space-y-3">
                    {data.projects.map((proj, idx) => (
                        <div key={idx}>
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-sm">{proj.name}</h3>
                                {proj.link && <span className="text-xs text-slate-500">{proj.link}</span>}
                            </div>
                            <p className="text-sm text-slate-600 mt-1">{proj.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Education */}
            <div className="mb-6">
                <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700">Education</h2>
                <div className="space-y-2">
                    {data.education.map((edu, idx) => (
                        <div key={idx} className="flex justify-between items-baseline">
                            <div>
                                <h3 className="font-bold text-sm">{edu.school}</h3>
                                <p className="text-sm text-slate-600">{edu.degree}</p>
                            </div>
                            <span className="text-xs font-medium text-slate-500">{edu.year}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Skills */}
            <div>
                <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-700">Skills</h2>
                <p className="text-sm leading-relaxed text-slate-800">{data.skills}</p>
            </div>
        </div>
    );
};

export default ResumePreviewShell;
