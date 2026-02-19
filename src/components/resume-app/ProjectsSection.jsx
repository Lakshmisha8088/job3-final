import React, { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import { TagInput } from './SkillsSection';

const ProjectsSection = ({ data, onChange }) => {
    const [expandedProject, setExpandedProject] = useState(0);

    const toggleProject = (index) => {
        setExpandedProject(expandedProject === index ? -1 : index);
    };

    const addProject = () => {
        const newProject = { name: "New Project", liveUrl: "", gitHubUrl: "", description: "", techStack: [] };
        const newProjects = [...data, newProject];
        onChange(newProjects);
        setExpandedProject(newProjects.length - 1);
    };

    const removeProject = (index) => {
        const newProjects = data.filter((_, i) => i !== index);
        onChange(newProjects);
    };

    const updateProject = (index, field, value) => {
        const newProjects = [...data];
        newProjects[index] = { ...newProjects[index], [field]: value };
        onChange(newProjects);
    };

    return (
        <section className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <h3 className="text-lg font-bold text-slate-800">Projects</h3>
                <button onClick={addProject} className="text-indigo-600 hover:bg-indigo-50 p-1 rounded">
                    <Plus size={18} />
                </button>
            </div>
            <div className="space-y-3">
                {data.map((item, index) => (
                    <div key={index} className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm transition-all">
                        <div
                            className="flex items-center justify-between p-4 bg-slate-50 cursor-pointer hover:bg-slate-100"
                            onClick={() => toggleProject(index)}
                        >
                            <span className="font-semibold text-slate-700">{item.name || "Untitled Project"}</span>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeProject(index); }}
                                    className="text-slate-400 hover:text-red-500 p-1"
                                >
                                    <Trash2 size={14} />
                                </button>
                                {expandedProject === index ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
                            </div>
                        </div>

                        {expandedProject === index && (
                            <div className="p-4 space-y-4 border-t border-slate-200 animate-in slide-in-from-top-2 duration-200">
                                <Input label="Project Title" value={item.name} onChange={(v) => updateProject(index, 'name', v)} />

                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="Live URL"
                                        value={item.liveUrl || ""}
                                        onChange={(v) => updateProject(index, 'liveUrl', v)}
                                        placeholder="https://..."
                                    />
                                    <Input
                                        label="GitHub URL"
                                        value={item.gitHubUrl || ""}
                                        onChange={(v) => updateProject(index, 'gitHubUrl', v)}
                                        placeholder="github.com/..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">
                                        Tech Stack
                                    </label>
                                    <TagInput
                                        tags={item.techStack || []}
                                        onTagsChange={(newTags) => updateProject(index, 'techStack', newTags)}
                                        placeholder="Add tech (e.g. React) + Enter"
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between">
                                        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wide">Description</label>
                                        <span className={`text-xs ${(item.description?.length || 0) > 200 ? 'text-red-500 font-bold' : 'text-slate-400'}`}>
                                            {item.description?.length || 0}/200
                                        </span>
                                    </div>
                                    <textarea
                                        value={item.description}
                                        onChange={(e) => updateProject(index, 'description', e.target.value)}
                                        placeholder="Describe features and impact..."
                                        rows={3}
                                        className="w-full p-2.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all placeholder:text-slate-300 resize-y"
                                    />
                                    <BulletGuidance text={item.description} />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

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

const BulletGuidance = ({ text }) => {
    if (!text) return null;

    const ACTION_VERBS = [
        "built", "developed", "designed", "implemented", "led", "improved", "created",
        "optimized", "automated", "managed", "engineered", "launched", "reduced", "increased"
    ];

    const lines = text.split('\n').filter(line => line.trim().length > 5);
    const suggestions = [];

    lines.forEach((line, i) => {
        const firstWord = line.trim().replace(/^[^a-zA-Z]+/, '').split(' ')[0].toLowerCase();
        const hasActionVerb = ACTION_VERBS.some(v => firstWord.includes(v) || v.includes(firstWord));
        const isStrongStart = ACTION_VERBS.includes(firstWord);

        if (!isStrongStart && !suggestions.includes("Start bullets with strong action verbs (Built, Led, Optimized).")) {
            suggestions.push("Start bullets with strong action verbs (Built, Led, Optimized).");
        }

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

export default ProjectsSection;
