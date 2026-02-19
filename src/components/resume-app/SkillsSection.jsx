import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';

const SkillsSection = ({ data, onChange }) => {
    const [isSuggesting, setIsSuggesting] = useState(false);

    // Ensure data is object
    const skills = typeof data === 'object' && !Array.isArray(data) ? data : {
        technical: [], soft: [], tools: []
    };

    const handleAdd = (category, skill) => {
        const currentCategory = skills[category] || [];
        if (!currentCategory.includes(skill)) {
            onChange({
                ...skills,
                [category]: [...currentCategory, skill]
            });
        }
    };

    const handleRemove = (category, skillToRemove) => {
        onChange({
            ...skills,
            [category]: (skills[category] || []).filter(s => s !== skillToRemove)
        });
    };

    const suggestSkills = () => {
        setIsSuggesting(true);
        setTimeout(() => {
            const suggestions = {
                technical: ["TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"],
                soft: ["Team Leadership", "Problem Solving"],
                tools: ["Git", "Docker", "AWS"]
            };

            onChange({
                technical: Array.from(new Set([...(skills.technical || []), ...suggestions.technical])),
                soft: Array.from(new Set([...(skills.soft || []), ...suggestions.soft])),
                tools: Array.from(new Set([...(skills.tools || []), ...suggestions.tools]))
            });
            setIsSuggesting(false);
        }, 1000);
    };

    return (
        <section className="space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <h3 className="text-lg font-bold text-slate-800">Skills</h3>
                <button
                    onClick={suggestSkills}
                    disabled={isSuggesting}
                    className="text-xs font-medium text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full hover:bg-purple-100 transition-colors flex items-center gap-1"
                >
                    {isSuggesting ? <span className="animate-pulse">Adding...</span> : <><Sparkles size={12} /> Suggest Skills</>}
                </button>
            </div>

            <div className="grid gap-6">
                <SkillGroup
                    title="Technical Skills"
                    skills={skills.technical}
                    onAdd={(s) => handleAdd('technical', s)}
                    onRemove={(s) => handleRemove('technical', s)}
                />
                <SkillGroup
                    title="Soft Skills"
                    skills={skills.soft}
                    onAdd={(s) => handleAdd('soft', s)}
                    onRemove={(s) => handleRemove('soft', s)}
                />
                <SkillGroup
                    title="Tools & Technologies"
                    skills={skills.tools}
                    onAdd={(s) => handleAdd('tools', s)}
                    onRemove={(s) => handleRemove('tools', s)}
                />
            </div>
        </section>
    );
};

const SkillGroup = ({ title, skills = [], onAdd, onRemove }) => (
    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
        <div className="flex justify-between items-center mb-3">
            <label className="text-xs font-bold uppercase tracking-wide text-slate-700">{title}</label>
            <span className="text-xs font-medium text-slate-400 px-2 py-0.5 bg-white rounded-full border border-slate-200">
                {skills.length}
            </span>
        </div>
        <TagInput
            tags={skills}
            onAdd={onAdd}
            onRemove={onRemove}
            placeholder={`Add ${title}...`}
        />
    </div>
);

const TagInput = ({ tags, onAdd, onRemove, onTagsChange, placeholder }) => {
    const [input, setInput] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const trimmed = input.trim();
            if (trimmed && !tags.includes(trimmed)) {
                if (onAdd) onAdd(trimmed);
                else if (onTagsChange) onTagsChange([...tags, trimmed]);
                setInput("");
            }
        }
    };

    const handleRemove = (tag) => {
        if (onRemove) onRemove(tag);
        else if (onTagsChange) onTagsChange(tags.filter(t => t !== tag));
    };

    return (
        <div className="space-y-2">
            <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1 bg-white text-slate-700 px-2.5 py-1 rounded-full text-sm font-medium border border-slate-200 shadow-sm animate-in zoom-in-50 duration-200">
                        {tag}
                        <button onClick={() => handleRemove(tag)} className="text-slate-400 hover:text-red-500 rounded-full hover:bg-slate-100 p-0.5 transition-colors">
                            <X size={12} />
                        </button>
                    </span>
                ))}
            </div>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder || "Type and press Enter..."}
                className="w-full p-2.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all placeholder:text-slate-400 bg-white"
            />
        </div>
    );
};

export default SkillsSection;
export { TagInput }; // Export TagInput for use in ProjectsSection
