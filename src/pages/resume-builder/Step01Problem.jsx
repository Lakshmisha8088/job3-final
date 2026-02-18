import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step01Problem = () => {
    return (
        <StepContainer
            title="Define the Problem"
            description="Identify the core problem your AI Resume Builder solves for users."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right to generate your artifact.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Act as a Senior Product Manager. Define a clear, concise problem statement for an AI-powered Resume Builder application.
                    Focus on the pain points of job seekers (formatting, ATS optimization, content writing).
                    Output a structured problem statement including:
                    1. The Problem
                    2. The Impact
                    3. The Solution Value Prop
                </div>
            </div>

            <h3 className="text-xl font-bold mb-3">Instructions</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
                <li>Read the prompt above.</li>
                <li>Refine it if necessary to match your vision.</li>
                <li>Paste the prompt (or the result from an LLM) into the <strong>Copy This Into Lovable</strong> box on the right.</li>
                <li>Click <strong>Build in Lovable</strong> to create the UI (optional for this step).</li>
                <li>Paste the final output into the box and click <strong>It Worked</strong> to proceed.</li>
            </ul>
        </StepContainer>
    );
};

export default Step01Problem;
