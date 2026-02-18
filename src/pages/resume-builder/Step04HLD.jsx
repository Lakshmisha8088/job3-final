import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step04HLD = () => {
    return (
        <StepContainer
            title="High Level Design (HLD)"
            description="Define the core modules and user flow."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Create the HLD for the Resume Builder.
                    Define the Sitemap:
                    - / (Landing)
                    - /builder (Main Editor)
                    - /preview (Live Preview)

                    Define the Core User Flow:
                    1. User inputs personal info
                    2. User pastes Job Description
                    3. AI optimizes resume content
                    4. User selects template
                    5. Export to PDF
                </div>
            </div>
        </StepContainer>
    );
};

export default Step04HLD;
