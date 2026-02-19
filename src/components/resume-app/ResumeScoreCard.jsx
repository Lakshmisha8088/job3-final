import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const ResumeScoreCard = ({ score, suggestions }) => {
    // Determine color based on score
    let colorClass = "text-red-600";
    let strokeClass = "stroke-red-600";
    let bgClass = "bg-red-50";
    let iconClass = "text-red-500";
    let label = "Needs Work";

    if (score >= 71) {
        colorClass = "text-emerald-600";
        strokeClass = "stroke-emerald-600";
        bgClass = "bg-emerald-50";
        iconClass = "text-emerald-500";
        label = "Strong Resume";
    } else if (score >= 41) {
        colorClass = "text-amber-600";
        strokeClass = "stroke-amber-600";
        bgClass = "bg-amber-50";
        iconClass = "text-amber-500";
        label = "Getting There";
    }

    // Circular Progress Props
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-6">
            <div className="flex items-center gap-6 mb-6">
                {/* Circular Progress */}
                <div className="relative w-20 h-20 shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                        {/* Background Circle */}
                        <circle
                            cx="40"
                            cy="40"
                            r={radius}
                            stroke="currentColor"
                            strokeWidth="6"
                            fill="transparent"
                            className="text-slate-100"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="40"
                            cy="40"
                            r={radius}
                            stroke="currentColor"
                            strokeWidth="6"
                            fill="transparent"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            strokeLinecap="round"
                            className={`${strokeClass} transition-all duration-1000 ease-out`}
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className={`text-xl font-bold ${colorClass}`}>{score}</span>
                    </div>
                </div>

                {/* Score Label */}
                <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">ATS Score</h3>
                    <div className={`text-lg font-bold ${colorClass}`}>{label}</div>
                    <p className="text-xs text-slate-400 mt-1">Target: 71+</p>
                </div>
            </div>

            {/* Suggestions */}
            <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-2 mb-3">
                    Top Improvements
                </h4>
                {suggestions.length > 0 ? (
                    suggestions.slice(0, 3).map((suggestion, idx) => ( // limit to 3
                        <div key={idx} className="flex items-start gap-2 text-sm text-slate-600 animate-in fade-in slide-in-from-left-1" style={{ animationDelay: `${idx * 100}ms` }}>
                            <AlertCircle size={16} className={`${iconClass} shrink-0 mt-0.5`} />
                            <span>{suggestion}</span>
                        </div>
                    ))
                ) : (
                    <div className="flex items-center gap-2 text-sm text-emerald-700 font-medium bg-emerald-50 p-3 rounded-lg">
                        <CheckCircle size={16} />
                        Great job! Your resume is looking strong.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeScoreCard;
