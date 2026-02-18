import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step02Market = () => {
    return (
        <StepContainer
            title="Market Research"
            description="Analyze the competitive landscape and identify your unique value proposition."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Conduct a market analysis for the AI Resume Builder.
                    Identify 3 major competitors (e.g., Teal, Rezi, Standard Resume).
                    Analyze their strengths and weaknesses.
                    Define our "Blue Ocean" strategy - what unique features will we offer?
                </div>
            </div>
        </StepContainer>
    );
};

export default Step02Market;
