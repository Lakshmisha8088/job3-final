import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step08Ship = () => {
    return (
        <StepContainer
            title="Ship & Deploy"
            description="Prepare your application for deployment."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Deployment Checklist:
                    1. Clean up console logs
                    2. Optimize images
                    3. Upload to GitHub
                    4. Deploy to Netlify/Vercel/GitHub Pages

                    Paste your Live URL here once deployed.
                </div>
            </div>
        </StepContainer>
    );
};

export default Step08Ship;
