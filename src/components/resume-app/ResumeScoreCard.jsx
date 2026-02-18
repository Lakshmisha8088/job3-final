import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const ResumeScoreCard = ({ score, suggestions }) => {
    // Determine color based on score
    let colorClass = "text-red-600";
    let bgClass = "bg-red-50 border-red-100";
    let progressColor = "bg-red-600";

    if (score >= 80) {
        colorClass = "text-emerald-600";
        bgClass = "bg-emerald-50 border-emerald-100";
        progressColor = "bg-emerald-600";
    } else if (score >= 50) {
        colorClass = "text-amber-600";
        bgClass = "bg-amber-50 border-amber-100";
        progressColor = "bg-amber-500";
    }

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    ATS Readiness Score
                </h3>
                <span className={`text-2xl font-bold ${colorClass}`}>{score}/100</span>
            </div>

            {/* Progress Bar */}
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden mb-5">
                <div
                    className={`h-full ${progressColor} transition-all duration-1000 ease-out`}
                    style={{ width: `${score}%` }}
                ></div>
            </div>

            {/* Top 3 Improvements */}
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Top 3 Improvements</h4>
            <div className="space-y-3">
                {suggestions.length > 0 ? (
                    suggestions.map((suggestion, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-slate-600 animate-in fade-in slide-in-from-left-1" style={{ animationDelay: `${idx * 100}ms` }}>
                            <AlertCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                            <span>{suggestion}</span>
                        </div>
                    ))
                ) : (
                    <div className="flex items-center gap-2 text-sm text-emerald-700 font-medium">
                        <CheckCircle size={16} />
                        Great job! Your resume is looking strong.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeScoreCard;
