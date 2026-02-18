
const STORAGE_PREFIX = 'rb_step_';
const MAX_STEP_KEY = 'rb_max_step';

export const STEPS = [
    { id: '01-problem', label: 'Problem Statement', number: 1 },
    { id: '02-market', label: 'Market Research', number: 2 },
    { id: '03-architecture', label: 'System Architecture', number: 3 },
    { id: '04-hld', label: 'High Level Design', number: 4 },
    { id: '05-lld', label: 'Low Level Design', number: 5 },
    { id: '06-build', label: 'Build Phase', number: 6 },
    { id: '07-test', label: 'Testing', number: 7 },
    { id: '08-ship', label: 'Ship & Deploy', number: 8 }
];

export const getArtifact = (stepId) => {
    return localStorage.getItem(`${STORAGE_PREFIX}${stepId}`) || '';
};

export const saveArtifact = (stepId, content) => {
    localStorage.setItem(`${STORAGE_PREFIX}${stepId}`, content);
    updateMaxStep(stepId);
};

export const getMaxStep = () => {
    return parseInt(localStorage.getItem(MAX_STEP_KEY) || '1', 10);
};

const updateMaxStep = (currentStepId) => {
    const currentStep = STEPS.find(s => s.id === currentStepId);
    if (!currentStep) return;

    const currentMax = getMaxStep();
    if (currentStep.number >= currentMax && currentStep.number < 8) {
        localStorage.setItem(MAX_STEP_KEY, (currentStep.number + 1).toString());
    }
};

export const isStepLocked = (stepId) => {
    const step = STEPS.find(s => s.id === stepId);
    if (!step) return true;
    return step.number > getMaxStep();
};
