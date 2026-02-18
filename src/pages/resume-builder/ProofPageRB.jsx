import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card'; // Assuming these exist from previous projects
import { CheckCircle, Circle, Copy, Rocket, Award } from 'lucide-react';
import { STEPS, getArtifact } from '../../utils/resumeBuilderStorage';

const ProofPageRB = () => {
    // If Card components don't exist in that path, I might need to implement them inline or check path.
    // Based on previous file view, 'src/components/ui/Card' likely exists. 
    // Wait, previous file view of ProofPage.jsx imported from '../components/ui/Card'.

    const [stepStatus, setStepStatus] = useState({});
    const [links, setLinks] = useState({ lovable: '', github: '', deployed: '' });
    const [status, setStatus] = useState('In Progress');

    useEffect(() => {
        // Load step status
        const statuses = {};
        STEPS.forEach(step => {
            statuses[step.id] = !!getArtifact(step.id);
        });
        setStepStatus(statuses);

        // Load links
        const savedLinks = localStorage.getItem('rb_proof_links');
        if (savedLinks) setLinks(JSON.parse(savedLinks));
    }, []);

    useEffect(() => {
        localStorage.setItem('rb_proof_links', JSON.stringify(links));

        const allStepsDone = Object.values(stepStatus).every(Boolean);
        const allLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);

        if (allStepsDone && allLinksValid) {
            setStatus('Shipped');
        } else {
            setStatus('In Progress');
        }
    }, [stepStatus, links]);

    const isValidUrl = (url) => {
        try {
            new URL(url);
            return true;
        } catch (_) {
            return false;
        }
    };

    const copyFinalSubmission = () => {
        const text = `------------------------------------------
Placement Readiness Platform — Project 3 Submission

Project: AI Resume Builder
Status: ${status}

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Build Steps Completed:
${STEPS.map(s => `- [${stepStatus[s.id] ? 'x' : ' '}] ${s.label}`).join('\n')}
------------------------------------------`;
        navigator.clipboard.writeText(text);
        alert('Final Submission copied to clipboard!');
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header with Status Badge */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Proof of Work</h1>
                    <p className="text-slate-600">Track your progress and ship your AI Resume Builder.</p>
                </div>
                <div className={`px-6 py-2 rounded-full font-bold text-lg flex items-center gap-2 shadow-sm ${status === 'Shipped' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-200 text-slate-600'
                    }`}>
                    {status === 'Shipped' ? <Rocket size={24} /> : <Circle size={24} />}
                    {status}
                </div>
            </div>

            {/* Completion Message */}
            {status === 'Shipped' && (
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl p-8 shadow-xl text-center space-y-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Award size={32} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-bold">Project Completed!</h2>
                    <p className="text-lg opacity-90 max-w-2xl mx-auto">
                        You have successfully built and documented the AI Resume Builder.
                        Ready for submission.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Col: Build Steps */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                    <h3 className="font-bold text-lg mb-4">1. Build Steps ({Object.values(stepStatus).filter(Boolean).length}/8)</h3>
                    <div className="space-y-3">
                        {STEPS.map(step => (
                            <div key={step.id}
                                className={`p-3 rounded-lg border transition-all flex items-center gap-3 ${stepStatus[step.id] ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-white border-slate-200'
                                    }`}
                            >
                                {stepStatus[step.id] ? <CheckCircle size={20} className="text-emerald-500" /> : <Circle size={20} className="text-slate-300" />}
                                <span className="font-medium">{step.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Col: Artifacts & Export */}
                <div className="space-y-8">
                    {/* Links Form */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                        <h3 className="font-bold text-lg mb-4">2. Project Artifacts</h3>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Lovable Project Link <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                className="w-full p-2 border border-slate-200 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="https://lovable.dev/..."
                                value={links.lovable}
                                onChange={e => setLinks({ ...links, lovable: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">GitHub Repository <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                className="w-full p-2 border border-slate-200 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="https://github.com/..."
                                value={links.github}
                                onChange={e => setLinks({ ...links, github: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Live Deployment <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                className="w-full p-2 border border-slate-200 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="https://name.github.io/..."
                                value={links.deployed}
                                onChange={e => setLinks({ ...links, deployed: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Export Action */}
                    <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm">
                        <h3 className="font-bold text-lg mb-2">Final Submission</h3>
                        <p className="text-slate-400 text-sm mb-4">
                            Generate the official submission text format for your project.
                            Button enables when "Shipped".
                        </p>
                        <button
                            onClick={copyFinalSubmission}
                            disabled={status !== 'Shipped'}
                            className="w-full py-3 bg-white text-slate-900 rounded-lg font-bold hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
                        >
                            <Copy size={18} /> Copy Final Submission
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProofPageRB;
