
export const calculateScore = (data) => {
    let score = 0;
    const suggestions = [];

    if (!data) return { score: 0, suggestions: [] };

    // 1. Summary Length (40-120 words)
    const summaryWords = data.summary ? data.summary.trim().split(/\s+/).length : 0;
    if (summaryWords >= 40 && summaryWords <= 120) {
        score += 15;
    } else {
        suggestions.push("Expand your summary (40+ words).");
    }

    // 2. Projects >= 2
    if (data.projects && data.projects.length >= 2) {
        score += 10;
    } else {
        suggestions.push("Add another project.");
    }

    // 3. Experience >= 1
    if (data.experience && data.experience.length >= 1) {
        score += 10;
    } else {
        suggestions.push("Add work experience (internship/project).");
    }

    // 4. Skills >= 8 items
    let skillsList = [];
    if (typeof data.skills === 'string') {
        skillsList = data.skills.split(',').filter(s => s.trim().length > 0);
    } else if (typeof data.skills === 'object' && data.skills !== null) {
        // Combine all arrays
        skillsList = [
            ...(data.skills.technical || []),
            ...(data.skills.soft || []),
            ...(data.skills.tools || [])
        ];
    }

    if (skillsList.length >= 8) {
        score += 10;
    } else {
        suggestions.push("Add more skills (target 8+ in total).");
    }

    // 5. GitHub or LinkedIn link exists
    const links = data.personal?.links || "";
    const hasSocial = /github\.com|linkedin\.com/i.test(links);
    if (hasSocial) {
        score += 10;
    } else {
        suggestions.push("Add GitHub or LinkedIn links.");
    }

    // 6. Numbers in bullets (Impact)
    const hasNumbers = (data.experience || []).some(exp => /\d+|%|k\b/i.test(exp.description || "")) ||
        (data.projects || []).some(proj => /\d+|%|k\b/i.test(proj.description || ""));
    if (hasNumbers) {
        score += 15;
    } else {
        suggestions.push("Add measurable impact (numbers, %, k) in bullets.");
    }

    // 7. Education complete
    const isEducationComplete = (data.education || []).some(edu => edu.degree && edu.school && edu.year);
    if (isEducationComplete) {
        score += 10;
    } else {
        suggestions.push("Complete your education details.");
    }

    return {
        score: Math.min(score, 100),
        suggestions: suggestions.slice(0, 3) // Return top 3 suggestions
    };
};
