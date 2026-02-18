import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step06Build = () => {
    return (
        <StepContainer
            title="Build Phase"
            description="Start building the application in Lovable."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Let's Build!

                    Create the initial UI for the Resume Builder.
                    Use a 2-column layout:
                    - Left: Scrollable Form Inputs (Accordion style)
                    - Right: Sticky Live Preview (A4 paper style)

                    Implement the 'PersonalDetails' form first.
                </div>
            </div>
        </StepContainer>
    );
};

export default Step06Build;
