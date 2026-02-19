
export const calculateScore = (data) => {
    let score = 0;
    const suggestions = [];

    if (!data) return { score: 0, suggestions: [] };

    const { personal, summary, experience, education, projects, skills } = data;

    // 1. Name provided (+10)
    if (personal?.name?.trim()) {
        score += 10;
    } else {
        suggestions.push("Add your full name (+10).");
    }

    // 2. Email provided (+10)
    if (personal?.email?.trim()) {
        score += 10;
    } else {
        suggestions.push("Add a professional email (+10).");
    }

    // 3. Summary > 50 chars (+10)
    if (summary?.trim().length > 50) {
        score += 10;
    } else {
        suggestions.push("Expand summary to > 50 characters (+10).");
    }

    // 4. Experience >= 1 checking for bullets (+15)
    // We assume if description exists, it has bullets/content
    if (experience?.length > 0 && experience[0].description?.trim()) {
        score += 15;
    } else {
        suggestions.push("Add at least one work experience with description (+15).");
    }

    // 5. Education >= 1 (+10)
    if (education?.length > 0) {
        score += 10;
    } else {
        suggestions.push("Add education details (+10).");
    }

    // 6. Skills >= 5 (+10)
    let skillsCount = 0;
    if (typeof skills === 'string') {
        skillsCount = skills.split(',').filter(s => s.trim()).length;
    } else if (typeof skills === 'object' && skills !== null) {
        skillsCount = (skills.technical?.length || 0) + (skills.soft?.length || 0) + (skills.tools?.length || 0);
    }
    if (skillsCount >= 5) {
        score += 10;
    } else {
        suggestions.push(`Add more skills (current: ${skillsCount}, target: 5+) (+10).`);
    }

    // 7. Projects >= 1 (+10)
    if (projects?.length > 0) {
        score += 10;
    } else {
        suggestions.push("Add at least one project (+10).");
    }

    // 8. Phone provided (+5)
    if (personal?.phone?.trim()) {
        score += 5;
    } else {
        suggestions.push("Add a phone number (+5).");
    }

    // 9. LinkedIn provided (+5)
    // Check links string or specific field if we had one. Usually links are in personal.links
    const links = personal?.links || "";
    if (/linkedin\.com/i.test(links)) {
        score += 5;
    } else {
        suggestions.push("Add LinkedIn URL to links (+5).");
    }

    // 10. GitHub provided (+5)
    if (/github\.com/i.test(links)) {
        score += 5;
    } else {
        suggestions.push("Add GitHub URL to links (+5).");
    }

    // 11. Action verbs in summary (+10)
    const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'managed', 'created', 'implemented', 'optimized', 'engineered', 'launched', 'spearheaded'];
    const summaryLower = (summary || "").toLowerCase();
    const hasActionVerb = actionVerbs.some(verb => summaryLower.includes(verb));
    if (hasActionVerb) {
        score += 10;
    } else {
        suggestions.push("Use action verbs in summary (e.g., Built, Led, Designed) (+10).");
    }

    return {
        score: Math.min(score, 100),
        suggestions: suggestions // Return all or slice if needed. UI handles display.
    };
};
