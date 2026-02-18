import React from 'react';
import StepContainer from '../../components/resume-builder/StepContainer';

const Step05LLD = () => {
    return (
        <StepContainer
            title="Low Level Design (LLD)"
            description="Design the component structure and state management."
        >
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-6">
                <h3 className="text-indigo-900 font-bold text-lg mb-2">Prompt for Lovable</h3>
                <p className="text-indigo-700 mb-4">
                    Copy this prompt into the Build Panel on the right.
                </p>
                <div className="bg-white p-4 rounded-lg border border-indigo-100 font-mono text-sm text-slate-600 shadow-sm">
                    Create the LLD (Component Hierarchy) for `Resumebuilder`.

                    Components:
                    - ResumeForm (Inputs)
                    - PersonalDetails
                    - ExperienceSection
                    - EducationSection
                    - ResumePreview (Visual)
                    - AISuggestionSidebar

                    State Management:
                    Define the JSON structure for the `resumeData` object.
                </div>
            </div>
        </StepContainer>
    );
};

export default Step05LLD;
