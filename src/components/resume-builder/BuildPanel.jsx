import React, { useState, useEffect } from 'react';
import { Copy, CheckCircle, AlertCircle, Play } from 'lucide-react';
import { getArtifact, saveArtifact } from '../../utils/resumeBuilderStorage';

const BuildPanel = ({ stepId, onArtifactSave }) => {
    const [artifact, setArtifact] = useState('');
    const [status, setStatus] = useState('idle'); // idle, saved, error

    useEffect(() => {
        setArtifact(getArtifact(stepId));
        setStatus('idle');
    }, [stepId]);

    const handleSave = (newStatus) => {
        if (!artifact.trim()) {
            setStatus('error');
            return;
        }

        // In a real app, "error" status might logically prevent saving, 
        // but here "Error" button is essentially "I tried but it failed", 
        // while "It Worked" means success. Use logic as requested.
        // Prompt says: "It Worked / Error / Add Screenshot".
        // functionality: "Next disabled until artifact uploaded."
        // So we only really "save" and enable next if it worked? 
        // Or do we save the error log?
        // Let's assume "It Worked" is the happy path that unlocks.

        if (newStatus === 'success') {
            saveArtifact(stepId, artifact);
            setStatus('saved');
            if (onArtifactSave) onArtifactSave();
        } else {
            setStatus('error');
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(artifact);
    };

    return (
        <div className="h-full flex flex-col bg-slate-50 border-l border-slate-200">
            <div className="p-4 border-b border-slate-200 bg-white">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <Play size={18} className="text-indigo-600" />
                    Build Console
                </h3>
            </div>

            <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Copy This Into Lovable
                        </label>
                        <button
                            onClick={copyToClipboard}
                            className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-medium"
                        >
                            <Copy size={12} /> Copy
                        </button>
                    </div>
                    <textarea
                        value={artifact}
                        onChange={(e) => setArtifact(e.target.value)}
                        className="w-full h-64 p-3 text-sm font-mono bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                        placeholder="Paste your prompt or artifact here..."
                    />
                </div>

                <div className="mt-auto space-y-3">
                    <a
                        href="https://lovable.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-center font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        Build in Lovable <ExternalLinkIcon size={16} />
                    </a>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => handleSave('error')}
                            className="py-2.5 px-4 bg-white border border-red-200 text-red-600 hover:bg-red-50 font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            <AlertCircle size={18} />
                            Error
                        </button>
                        <button
                            onClick={() => handleSave('success')}
                            className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
                        >
                            <CheckCircle size={18} />
                            It Worked
                        </button>
                    </div>

                    {status === 'saved' && (
                        <div className="p-3 bg-emerald-50 text-emerald-700 text-sm rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
                            <CheckCircle size={16} />
                            Artifact saved! Step unlocked.
                        </div>
                    )}
                    {status === 'error' && (
                        <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
                            <AlertCircle size={16} />
                            {artifact.trim() ? "Marked as error. Try refining." : "Please enter an artifact first."}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ExternalLinkIcon = ({ size }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
)

export default BuildPanel;
