import React, { useState, useEffect } from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';
import { Card, CardContent } from '../../components/ui/Card'; // Assuming these exist, otherwise I'll use div
import { CheckCircle, AlertTriangle, RotateCcw } from 'lucide-react';

const TEST_CASES = [
    { id: 'storage_save', label: 'Local Storage', hint: 'Fill forms, refresh page. Does data persist?' },
    { id: 'preview_update', label: 'Live Preview', hint: 'Edit a field. Does the preview update instantly?' },
    { id: 'template_switch', label: 'Template Switching', hint: 'Switch templates. Does data remain intact?' },
    { id: 'theme_persist', label: 'Theme Persistence', hint: 'Change color, refresh. Is color still applied?' },
    { id: 'ats_calc', label: 'ATS Score Calc', hint: 'Does adding items (e.g. email) increase score?' },
    { id: 'score_live', label: 'Live Score Update', hint: 'Edit resume. Does score circle update live?' },
    { id: 'export_btns', label: 'Export Buttons', hint: 'Test Copy Text and Download PDF buttons.' },
    { id: 'empty_states', label: 'Empty States', hint: 'Clear data. Does app handle empty state gracefully?' },
    { id: 'mobile_layout', label: 'Mobile Layout', hint: 'Resize browser. Is layout usable on small screens?' },
    { id: 'console_errors', label: 'Console Check', hint: 'Open DevTools (F12). Are there any red errors?' }
];

const STORAGE_KEY = 'rb_test_checklist';

const Step07Test = () => {
    const [checkedItems, setCheckedItems] = useState({});

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            setCheckedItems(JSON.parse(saved));
        }
    }, []);

    const handleToggle = (id) => {
        const newItems = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newItems);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
    };

    const handleReset = () => {
        if (window.confirm('Reset test progress?')) {
            setCheckedItems({});
            localStorage.removeItem(STORAGE_KEY);
        }
    };

    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const isComplete = checkedCount === TEST_CASES.length;

    return (
        <StepContainer
            title="Verification & Testing"
            description="Validate that your resume features work as expected before shipping."
        >
            <div className="space-y-6">
                {/* Status Card */}
                <div className={`border-l-4 rounded-r-lg bg-white p-6 shadow-sm ${isComplete ? 'border-l-emerald-500' : 'border-l-amber-500'}`}>
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                                {isComplete ? <CheckCircle className="text-emerald-500" /> : <AlertTriangle className="text-amber-500" />}
                                {isComplete ? 'Ready to Ship' : 'Testing in Progress'}
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                {isComplete ? 'All systems operational.' : 'Complete verify items below.'}
                            </p>
                        </div>
                        <div className="text-2xl font-bold text-slate-900">
                            {checkedCount} <span className="text-slate-400 text-lg">/ {TEST_CASES.length}</span>
                        </div>
                    </div>
                </div>

                {/* Checklist */}
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                        <h3 className="font-bold text-slate-700">Feature Checklist</h3>
                        <button
                            onClick={handleReset}
                            className="text-xs font-semibold text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors"
                        >
                            <RotateCcw size={14} /> Reset
                        </button>
                    </div>

                    <div className="divide-y divide-slate-100">
                        {TEST_CASES.map((item) => (
                            <label
                                key={item.id}
                                className="flex items-start gap-4 p-4 hover:bg-slate-50 transition-colors cursor-pointer group"
                            >
                                <div className="mt-0.5">
                                    <input
                                        type="checkbox"
                                        checked={!!checkedItems[item.id]}
                                        onChange={() => handleToggle(item.id)}
                                        className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                                    />
                                </div>
                                <div className="flex-1">
                                    <div className={`font-medium ${checkedItems[item.id] ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                                        {item.label}
                                    </div>
                                    <p className="text-sm text-slate-500 mt-0.5 group-hover:text-indigo-600 transition-colors">
                                        {item.hint}
                                    </p>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </StepContainer>
    );
};

export default Step07Test;
