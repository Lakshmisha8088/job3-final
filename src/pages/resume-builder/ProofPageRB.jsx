import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Copy, Rocket, Award, ExternalLink, AlertTriangle } from 'lucide-react';
import { STEPS, getArtifact } from '../../utils/resumeBuilderStorage';

const ProofPageRB = () => {
    const [stepStatus, setStepStatus] = useState({});
    const [testStatus, setTestStatus] = useState({ complete: false, count: 0, total: 10 });
    const [links, setLinks] = useState({ lovable: '', github: '', deployed: '' });
    const [status, setStatus] = useState('In Progress');

    // Expected Test Keys
    const TEST_KEYS = [
        'storage_save', 'preview_update', 'template_switch', 'theme_persist',
        'ats_calc', 'score_live', 'export_btns', 'empty_states',
        'mobile_layout', 'console_errors'
    ];

    useEffect(() => {
        // 1. Load Step Status (1-8)
        const statuses = {};
        STEPS.forEach(step => {
            statuses[step.id] = !!getArtifact(step.id);
        });
        setStepStatus(statuses);

        // 2. Load Test Checklist Status
        const savedTests = localStorage.getItem('rb_test_checklist');
        if (savedTests) {
            const parsed = JSON.parse(savedTests);
            const doneCount = TEST_KEYS.filter(k => parsed[k]).length;
            setTestStatus({
                complete: doneCount === TEST_KEYS.length,
                count: doneCount,
                total: TEST_KEYS.length
            });
        }

        // 3. Load Links
        const savedLinks = localStorage.getItem('rb_final_submission'); // Using new key requested
        if (savedLinks) setLinks(JSON.parse(savedLinks));
    }, []);

    useEffect(() => {
        // Persist Links
        localStorage.setItem('rb_final_submission', JSON.stringify(links));

        // Calculate Status
        const stepsComplete = Object.values(stepStatus).every(Boolean);
        const testsComplete = testStatus.complete;
        const linksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);

        if (stepsComplete && testsComplete && linksValid) {
            setStatus('Shipped');
        } else {
            setStatus('In Progress');
        }
    }, [stepStatus, testStatus, links]);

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
AI Resume Builder — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;
        navigator.clipboard.writeText(text).then(() => {
            alert('Final Submission copied to clipboard!');
        });
    };

    const isShipped = status === 'Shipped';

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Proof of Work</h1>
                    <p className="text-slate-500 mt-1">Validate your progress and ship your Project 3.</p>
                </div>
                <div className={`px-6 py-2 rounded-full font-bold text-lg flex items-center gap-2 shadow-sm transition-all duration-300 ${isShipped ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 ring-2 ring-emerald-500 ring-offset-2' : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                    {isShipped ? <Rocket size={20} /> : <Circle size={20} />}
                    {status}
                </div>
            </div>

            {/* Success Message */}
            {isShipped && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center space-y-3 animate-in fade-in zoom-in-95 duration-500">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-100 mb-2">
                        <Award size={32} className="text-indigo-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">Project 3 Shipped Successfully.</h2>
                    <p className="text-slate-500 max-w-lg mx-auto">
                        Your AI Resume Builder is complete, verified, and deployed.
                        You are ready to submit.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* LEFT COLUMN: Progress Tracking */}
                <div className="space-y-6">
                    {/* A) Step Overview */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                            <span>1. Build Steps</span>
                            <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">
                                {Object.values(stepStatus).filter(Boolean).length} / 8
                            </span>
                        </h3>
                        <div className="space-y-2">
                            {STEPS.map(step => (
                                <div key={step.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                                    <div className="flex items-center gap-3">
                                        {stepStatus[step.id] ? (
                                            <CheckCircle size={18} className="text-emerald-500" />
                                        ) : (
                                            <Circle size={18} className="text-slate-300" />
                                        )}
                                        <span className={`text-sm font-medium ${stepStatus[step.id] ? 'text-slate-700' : 'text-slate-400'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                    {stepStatus[step.id] && <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">Done</span>}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* B) Test Checklist Status */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                            <span>2. Verification</span>
                            <span className={`text-xs px-2 py-1 rounded ${testStatus.complete ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {testStatus.complete ? 'PASSED' : 'PENDING'}
                            </span>
                        </h3>
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${testStatus.complete ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                {testStatus.complete ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
                            </div>
                            <div>
                                <div className="font-medium text-slate-900">Step 7 Checklist</div>
                                <div className="text-sm text-slate-500">
                                    {testStatus.count} / {testStatus.total} tests passed
                                </div>
                            </div>
                            {!testStatus.complete && (
                                <a href="#/rb/07-test" className="ml-auto text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline">
                                    Go to Step 7
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: Artifacts & Submission */}
                <div className="space-y-6">
                    {/* C) Artifact Collection */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-4">3. Project Artifacts</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                                    Lovable Project Link <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={links.lovable}
                                    onChange={e => setLinks({ ...links, lovable: e.target.value })}
                                    placeholder="https://lovable.dev/..."
                                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                                    GitHub Repository <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={links.github}
                                    onChange={e => setLinks({ ...links, github: e.target.value })}
                                    placeholder="https://github.com/..."
                                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                                    Live Deployment <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={links.deployed}
                                    onChange={e => setLinks({ ...links, deployed: e.target.value })}
                                    placeholder="https://...netlify.app"
                                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    {/* D) Final Submission */}
                    <div className={`rounded-xl p-6 shadow-sm border transition-all ${isShipped ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-100 border-slate-200 text-slate-400'}`}>
                        <h3 className="font-bold text-lg mb-2">Final Submission</h3>
                        <p className="text-sm opacity-80 mb-6">
                            Generate the official submission text. This button activates only when the project is fully shipped.
                        </p>
                        <button
                            onClick={copyFinalSubmission}
                            disabled={!isShipped}
                            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${isShipped
                                ? 'bg-white text-slate-900 hover:bg-slate-50 shadow-lg transform hover:-translate-y-0.5'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                }`}
                        >
                            <Copy size={18} />
                            Copy Final Submission
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProofPageRB;
