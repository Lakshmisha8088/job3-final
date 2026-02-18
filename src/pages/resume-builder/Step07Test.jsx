import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step07Test = () => {
    return (
        <StepContainer
            title="Testing Strategy"
            description="Define test cases to ensure reliability."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Generate a Test Checklist for the Resume Builder.

                    Include 5 key test cases:
                    1. Data Persistence (refresh page)
                    2. PDF Generation Layout (no cut-off text)
                    3. AI Content Generation speed/quality
                    4. Responsive Design (Mobile vs Desktop)
                    5. Empty State handling
                </div>
            </div>
        </StepContainer>
    );
};

export default Step07Test;
