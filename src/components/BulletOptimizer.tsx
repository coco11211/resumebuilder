import React, { useState, useEffect } from 'react';
import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';
import { analyzeBullet, BulletOptimization } from '../utils/bulletOptimizer';

interface BulletOptimizerProps {
  bullet: string;
  onOptimize: (optimized: string) => void;
}

export const BulletOptimizerComponent: React.FC<BulletOptimizerProps> = ({ bullet, onOptimize }) => {
  const [analysis, setAnalysis] = useState<BulletOptimization | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (bullet.trim()) {
      const result = analyzeBullet(bullet);
      setAnalysis(result);
    } else {
      setAnalysis(null);
    }
  }, [bullet]);

  if (!analysis) return null;

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBackground = (score: number): string => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-blue-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-semibold">Impact Score:</span>
          <span className={`text-sm font-bold ${getScoreColor(analysis.score)}`}>
            {analysis.score}/100
          </span>
          <div className={`px-2 py-1 rounded text-xs font-medium ${getScoreBackground(analysis.score)}`}>
            {analysis.score >= 80 ? 'Excellent' : analysis.score >= 60 ? 'Good' : analysis.score >= 40 ? 'Fair' : 'Needs Work'}
          </div>
        </div>
        {analysis.suggestions.length > 0 && (
          <button
            onClick={() => setShowSuggestions(!showSuggestions)}
            className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <Lightbulb className="w-3 h-3" />
            {showSuggestions ? 'Hide' : 'Show'} Suggestions
          </button>
        )}
      </div>

      {showSuggestions && analysis.suggestions.length > 0 && (
        <div className="mt-2 space-y-2">
          <div className="text-xs font-semibold text-gray-700 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Suggestions for Improvement:
          </div>
          <ul className="text-xs space-y-1 ml-4">
            {analysis.suggestions.map((suggestion, index) => (
              <li key={index} className="text-gray-600">• {suggestion}</li>
            ))}
          </ul>

          {analysis.optimized !== analysis.original && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="text-xs font-semibold text-gray-700 mb-1">Suggested Improvement:</div>
              <div className="text-xs text-gray-800 bg-blue-50 p-2 rounded border border-blue-200">
                {analysis.optimized}
              </div>
              <button
                onClick={() => onOptimize(analysis.optimized)}
                className="mt-2 text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
              >
                Apply Suggestion
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
