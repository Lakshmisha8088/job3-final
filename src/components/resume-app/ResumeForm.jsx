import React from 'react';
import { Plus, Trash2, RotateCcw, Lightbulb } from 'lucide-react';

const ResumeForm = ({ data, setData }) => {

    const handleChange = (section, field, value) => {
        setData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    const handleArrayChange = (section, index, field, value) => {
        const newArray = [...data[section]];
        newArray[index] = { ...newArray[index], [field]: value };
        setData(prev => ({ ...prev, [section]: newArray }));
    };

    const addItem = (section, template) => {
        setData(prev => ({
            ...prev,
            [section]: [...prev[section], template]
        }));
    };

    const removeItem = (section, index) => {
        setData(prev => ({
            ...prev,
            [section]: prev[section].filter((_, i) => i !== index)
        }));
    };

    const loadSampleData = () => {
        setData({
            personal: {
                name: "Alex Jensen",
                email: "alex.j@example.com",
                phone: "(555) 123-4567",
                location: "San Francisco, CA",
                links: "linkedin.com/in/alexj | github.com/alexj"
            },
            summary: "Experienced Full Stack Developer with 5+ years of expertise in building scalable web applications. Passionate about clean code, UI/UX design, and cloud architecture.",
            experience: [
                { id: 1, role: "Senior Frontend Engineer", company: "TechCorp Inc.", duration: "2021 - Present", description: "• Spearheaded the migration of legacy app to React 18, improving performance by 40%.\n• Mentored junior developers and established code review standards." },
                { id: 2, role: "Web Developer", company: "Creative Types Studio", duration: "2018 - 2021", description: "• Developed responsive websites for 20+ clients using HTML5, CSS3, and JavaScript.\n• Collaborated with designers to implement pixel-perfect UIs." }
            ],
            education: [
                { id: 1, degree: "B.S. Computer Science", school: "Stanford University", year: "2018" }
            ],
            projects: [
                { id: 1, name: "E-Commerce Dashboard", link: "github.com/alexj/dash", description: "A comprehensive analytics dashboard built with Next.js and Tremor." }
            ],
            skills: "React, TypeScript, Node.js, Tailwind CSS, PostgreSQL, AWS"
        });
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex justify-end">
                <button
                    onClick={loadSampleData}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-md transition-colors flex items-center gap-1"
                >
                    <RotateCcw size={12} />
                    Load Sample Data
                </button>
            </div>

            {/* Personal Info */}
            <section className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Full Name" value={data.personal.name} onChange={(v) => handleChange('personal', 'name', v)} />
                    <Input label="Email" value={data.personal.email} onChange={(v) => handleChange('personal', 'email', v)} />
                    <Input label="Phone" value={data.personal.phone} onChange={(v) => handleChange('personal', 'phone', v)} />
                    <Input label="Location" value={data.personal.location} onChange={(v) => handleChange('personal', 'location', v)} />
                    <div className="md:col-span-2">
                        <Input label="Links (LinkedIn, GitHub)" value={data.personal.links} onChange={(v) => handleChange('personal', 'links', v)} placeholder="e.g. linkedin.com/in/me" />
                    </div>
                </div>
            </section>

            {/* Summary */}
            <section className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">Professional Summary</h3>
                <TextArea label="Summary" value={data.summary} onChange={(v) => setData(p => ({ ...p, summary: v }))} rows={4} placeholder="Briefly describe your career highlights..." />
            </section>

            {/* Experience */}
            <section className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <h3 className="text-lg font-bold text-slate-800">Experience</h3>
                    <button onClick={() => addItem('experience', { role: "", company: "", duration: "", description: "" })} className="text-indigo-600 hover:bg-indigo-50 p-1 rounded"><Plus size={18} /></button>
                </div>
                <div className="space-y-6">
                    {data.experience.map((item, index) => (
                        <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative group animate-in slide-in-from-left-2">
                            <button onClick={() => removeItem('experience', index)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16} /></button>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                                <Input label="Role Title" value={item.role} onChange={(v) => handleArrayChange('experience', index, 'role', v)} />
                                <Input label="Company" value={item.company} onChange={(v) => handleArrayChange('experience', index, 'company', v)} />
                                <Input label="Duration" value={item.duration} onChange={(v) => handleArrayChange('experience', index, 'duration', v)} placeholder="Jan 2020 - Present" />
                            </div>
                            <TextArea label="Description" value={item.description} onChange={(v) => handleArrayChange('experience', index, 'description', v)} rows={3} />

                            {/* NEW: Bullet Guidance */}
                            <BulletGuidance text={item.description} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Projects */}
            <section className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <h3 className="text-lg font-bold text-slate-800">Projects</h3>
                    <button onClick={() => addItem('projects', { name: "", link: "", description: "" })} className="text-indigo-600 hover:bg-indigo-50 p-1 rounded"><Plus size={18} /></button>
                </div>
                <div className="space-y-4">
                    {data.projects.map((item, index) => (
                        <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative group">
                            <button onClick={() => removeItem('projects', index)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16} /></button>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                                <Input label="Project Name" value={item.name} onChange={(v) => handleArrayChange('projects', index, 'name', v)} />
                                <Input label="Link" value={item.link} onChange={(v) => handleArrayChange('projects', index, 'link', v)} />
                            </div>
                            <TextArea label="Description" value={item.description} onChange={(v) => handleArrayChange('projects', index, 'description', v)} rows={2} />

                            {/* NEW: Bullet Guidance */}
                            <BulletGuidance text={item.description} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Education */}
            <section className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <h3 className="text-lg font-bold text-slate-800">Education</h3>
                    <button onClick={() => addItem('education', { degree: "", school: "", year: "" })} className="text-indigo-600 hover:bg-indigo-50 p-1 rounded"><Plus size={18} /></button>
                </div>
                <div className="space-y-4">
                    {data.education.map((item, index) => (
                        <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative group">
                            <button onClick={() => removeItem('education', index)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16} /></button>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <Input label="Degree" value={item.degree} onChange={(v) => handleArrayChange('education', index, 'degree', v)} />
                                <Input label="School/University" value={item.school} onChange={(v) => handleArrayChange('education', index, 'school', v)} />
                                <Input label="Year" value={item.year} onChange={(v) => handleArrayChange('education', index, 'year', v)} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Skills */}
            <section className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">Skills</h3>
                <TextArea label="Skills (Comma separated)" value={data.skills} onChange={(v) => setData(p => ({ ...p, skills: v }))} rows={2} placeholder="Java, Python, Leadership..." />
            </section>
        </div>
    );
};

// UI Helpers
const Input = ({ label, value, onChange, placeholder, type = "text" }) => (
    <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">{label}</label>
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full p-2.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all placeholder:text-slate-300"
        />
    </div>
);

const TextArea = ({ label, value, onChange, placeholder, rows = 3 }) => (
    <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">{label}</label>
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={rows}
            className="w-full p-2.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all placeholder:text-slate-300 resize-y"
        />
    </div>
);

const BulletGuidance = ({ text }) => {
    if (!text) return null;

    const ACTION_VERBS = [
        "built", "developed", "designed", "implemented", "led", "improved", "created",
        "optimized", "automated", "managed", "engineered", "launched", "reduced", "increased"
    ];

    const lines = text.split('\n').filter(line => line.trim().length > 5);
    const suggestions = [];

    lines.forEach((line, i) => {
        // Check for Action Verb (simplified check for first word)
        const firstWord = line.trim().replace(/^[^a-zA-Z]+/, '').split(' ')[0].toLowerCase();
        const hasActionVerb = ACTION_VERBS.some(v => firstWord.includes(v) || v.includes(firstWord)); // fuzzy

        // Exact verb check might be better:
        const isStrongStart = ACTION_VERBS.includes(firstWord);

        if (!isStrongStart && !suggestions.includes("Start bullets with strong action verbs (Built, Led, Optimized).")) {
            suggestions.push("Start bullets with strong action verbs (Built, Led, Optimized).");
        }

        // Check for Numbers
        const hasNumbers = /\d+|%|k\b/i.test(line);
        if (!hasNumbers && !suggestions.includes("Add measurable impact (numbers, %, etc.).")) {
            suggestions.push("Add measurable impact (numbers, %, etc.).");
        }
    });

    if (suggestions.length === 0) return null;

    return (
        <div className="mt-2 bg-indigo-50 p-2.5 rounded-md border border-indigo-100 flex gap-2 animate-in fade-in">
            <Lightbulb size={16} className="text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
                {suggestions.map((msg, idx) => (
                    <p key={idx} className="text-xs text-indigo-800 font-medium">{msg}</p>
                ))}
            </div>
        </div>
    );
};

export default ResumeForm;
