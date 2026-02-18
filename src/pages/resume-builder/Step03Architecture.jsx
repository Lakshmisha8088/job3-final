import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step03Architecture = () => {
    return (
        <StepContainer
            title="System Architecture"
            description="Design the high-level architecture of the application."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Design the system architecture for the AI Resume Builder using specific tech stack:
                    - Frontend: React + Tailwind + Lucide
                    - AI: Gemini API / OpenAI API
                    - Storage: LocalStorage (MVP) / Supabase (Future)
                    - PDF Generation: html2pdf or react-pdf

                    Create a mermaid diagram code block showing the data flow between User, App, AI Service, and PDF Generator.
                </div>
            </div>
        </StepContainer>
    );
};

export default Step03Architecture;
