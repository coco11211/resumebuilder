import { BulletOptimization } from '../types/resume';

const ACTION_VERBS = [
  'Achieved', 'Accelerated', 'Accomplished', 'Administered', 'Advanced',
  'Analyzed', 'Architected', 'Automated', 'Built', 'Collaborated',
  'Created', 'Decreased', 'Delivered', 'Designed', 'Developed',
  'Directed', 'Drove', 'Engineered', 'Enhanced', 'Established',
  'Executed', 'Expanded', 'Generated', 'Grew', 'Improved',
  'Implemented', 'Increased', 'Innovated', 'Integrated', 'Launched',
  'Led', 'Managed', 'Optimized', 'Orchestrated', 'Pioneered',
  'Reduced', 'Redesigned', 'Restructured', 'Scaled', 'Spearheaded',
  'Streamlined', 'Strengthened', 'Transformed', 'Upgraded'
];

const WEAK_VERBS = [
  'did', 'made', 'worked', 'helped', 'tried', 'used',
  'was', 'were', 'am', 'is', 'are', 'been'
];

export const analyzeBullet = (bullet: string): BulletOptimization => {
  const suggestions: string[] = [];
  let score = 50; // Base score

  // Check for action verbs
  const startsWithActionVerb = ACTION_VERBS.some(verb =>
    bullet.toLowerCase().startsWith(verb.toLowerCase())
  );

  if (startsWithActionVerb) {
    score += 15;
  } else {
    suggestions.push('Start with a strong action verb');
    score -= 10;
  }

  // Check for weak verbs
  const containsWeakVerb = WEAK_VERBS.some(verb =>
    bullet.toLowerCase().includes(` ${verb} `) || bullet.toLowerCase().startsWith(`${verb} `)
  );

  if (containsWeakVerb) {
    suggestions.push('Replace weak verbs with stronger alternatives');
    score -= 15;
  }

  // Check for metrics/numbers
  const hasNumbers = /\d+/.test(bullet);
  if (hasNumbers) {
    score += 20;
  } else {
    suggestions.push('Add quantifiable metrics or numbers (e.g., percentages, counts, time saved)');
    score -= 10;
  }

  // Check for percentages or dollar amounts
  const hasPercentage = /%|\$|million|thousand|k\b/i.test(bullet);
  if (hasPercentage) {
    score += 10;
  }

  // Check length (ideal: 10-20 words)
  const wordCount = bullet.split(/\s+/).length;
  if (wordCount < 8) {
    suggestions.push('Add more detail - bullet is too short');
    score -= 10;
  } else if (wordCount > 25) {
    suggestions.push('Consider making this more concise');
    score -= 5;
  } else {
    score += 10;
  }

  // Check for technical terms (basic check)
  const hasTechnicalTerms = /\b(API|SDK|SQL|AWS|Azure|GCP|CI\/CD|Docker|Kubernetes|React|Python|Java|JavaScript|TypeScript|database|algorithm|architecture|framework|infrastructure)\b/i.test(bullet);
  if (hasTechnicalTerms) {
    score += 5;
  }

  // Ensure score is between 0-100
  score = Math.max(0, Math.min(100, score));

  // Generate optimized version
  const optimized = optimizeBullet(bullet, suggestions);

  return {
    original: bullet,
    optimized,
    score,
    suggestions,
  };
};

const optimizeBullet = (bullet: string, suggestions: string[]): string => {
  let optimized = bullet;

  // If doesn't start with action verb, try to add one
  if (!ACTION_VERBS.some(verb => bullet.toLowerCase().startsWith(verb.toLowerCase()))) {
    // Try to identify the main verb and replace it
    const lowerBullet = bullet.toLowerCase();
    WEAK_VERBS.forEach(weakVerb => {
      if (lowerBullet.startsWith(weakVerb + ' ')) {
        // Replace with a suitable action verb
        const actionVerb = ACTION_VERBS[Math.floor(Math.random() * 10)]; // Pick from first 10
        optimized = optimized.replace(new RegExp(`^${weakVerb}`, 'i'), actionVerb);
      }
    });
  }

  // If no numbers, suggest adding them
  if (!/\d+/.test(optimized) && !optimized.includes('[X]')) {
    // Add placeholder for metrics
    optimized = optimized.replace(/\.$/, ' by [X]%.');
  }

  return optimized;
};

export const scoreBullets = (bullets: string[]): number => {
  if (bullets.length === 0) return 0;

  const totalScore = bullets.reduce((sum, bullet) => {
    return sum + analyzeBullet(bullet).score;
  }, 0);

  return Math.round(totalScore / bullets.length);
};

export const generateBulletSuggestions = (jobDescription: string, role: string): string[] => {
  // This is a simplified version. In a real app, you might use AI/ML here
  const suggestions: string[] = [];

  const keywords = jobDescription.toLowerCase().match(/\b\w{4,}\b/g) || [];
  const uniqueKeywords = [...new Set(keywords)].slice(0, 10);

  suggestions.push(
    `${ACTION_VERBS[0]} [metric] for ${role} by implementing [technology/method]`,
    `${ACTION_VERBS[5]} ${uniqueKeywords[0] || 'solution'} that ${ACTION_VERBS[10].toLowerCase()}d [result] by [X]%`,
    `${ACTION_VERBS[15]} cross-functional teams to ${ACTION_VERBS[20].toLowerCase()} [outcome]`,
    `${ACTION_VERBS[25]}d [process/system] reducing [metric] by [X]% and improving [outcome]`
  );

  return suggestions;
};
