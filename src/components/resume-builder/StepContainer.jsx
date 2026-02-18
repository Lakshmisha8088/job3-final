import React from 'react';

const StepContainer = ({ title, description, children }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-2 border-b border-slate-100 pb-6">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{title}</h1>
                <p className="text-lg text-slate-500 max-w-2xl">{description}</p>
            </div>

            <div className="prose prose-slate max-w-none">
                {children}
            </div>
        </div>
    );
};

export default StepContainer;
