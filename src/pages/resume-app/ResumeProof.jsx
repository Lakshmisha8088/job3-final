import React from 'react';
import { Card, CardContent } from '../../components/ui/Card'; // Assuming these exist, otherwise fallback to div
import { Rocket } from 'lucide-react';

const ResumeProof = () => {
    return (
        <div className="max-w-4xl mx-auto p-12">
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-indigo-100 text-indigo-700 rounded-full">
                    <Rocket size={32} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Proof of Work</h1>
                    <p className="text-slate-500">Artifacts and milestones for the AI Resume Builder.</p>
                </div>
            </div>

            <div className="grid gap-6">
                <div className="p-6 bg-white rounded-lg border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Milestone 1: Skeleton Build</h3>
                    <p className="text-slate-600 mb-4">
                        Successfully implemented the core routing, layout, and component structure for the AI Resume Builder.
                        Includes:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 space-y-1 ml-2">
                        <li>Two-column Builder interface with real-time preview</li>
                        <li>Clean, typography-focused Resume Layout</li>
                        <li>Persistent LocalStorage state management</li>
                        <li>Responsive Form Inputs (Personal, Experience, Education, Projects)</li>
                    </ul>
                    <div className="mt-4 inline-flex items-center gap-2 text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-md">
                        Status: Complete
                    </div>
                </div>

                <div className="p-6 bg-slate-50 rounded-lg border border-slate-200 border-dashed">
                    <h3 className="text-lg font-bold text-slate-400 mb-2">Milestone 2: AI Integration</h3>
                    <p className="text-slate-400">
                        Pending... (Scoring, Resume Analysis, Text Improvement)
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ResumeProof;
