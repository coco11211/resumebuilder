import React, { useState } from 'react';
import { FileText, BarChart3, History, Sparkles } from 'lucide-react';
import { ResumeEditor } from './components/ResumeEditor';
import { SkillHeatmap } from './components/SkillHeatmap';
import { VersionManager } from './components/VersionManager';
import { useResumeStore } from './store/resumeStore';
import { generateBulletSuggestions } from './utils/bulletOptimizer';

function App() {
  const { currentResume } = useResumeStore();
  const [activeView, setActiveView] = useState<'editor' | 'heatmap' | 'versions' | 'tailor'>('editor');
  const [jobDescription, setJobDescription] = useState('');
  const [tailoringSuggestions, setTailoringSuggestions] = useState<string[]>([]);

  const handleTailorResume = () => {
    if (jobDescription.trim()) {
      const suggestions = generateBulletSuggestions(jobDescription, 'Professional');
      setTailoringSuggestions(suggestions);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <FileText className="w-8 h-8 text-blue-600" />
                Dynamic Resume Builder
              </h1>
              <p className="text-gray-600 mt-1">
                Create, optimize, and track your professional resume
              </p>
            </div>
            <div className="text-sm text-gray-500">
              {currentResume && (
                <div className="text-right">
                  <div className="font-semibold">{currentResume.personalInfo.fullName || 'Untitled Resume'}</div>
                  <div>Last updated: {new Date(currentResume.updatedAt).toLocaleDateString()}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveView('editor')}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${
                activeView === 'editor'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              Resume Editor
            </button>
            <button
              onClick={() => setActiveView('heatmap')}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${
                activeView === 'heatmap'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Skill Heatmap
            </button>
            <button
              onClick={() => setActiveView('versions')}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${
                activeView === 'versions'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <History className="w-4 h-4" />
              Version History
            </button>
            <button
              onClick={() => setActiveView('tailor')}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${
                activeView === 'tailor'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Job Tailoring
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'editor' && <ResumeEditor />}

        {activeView === 'heatmap' && currentResume && (
          <div>
            {currentResume.skills.length > 0 ? (
              <SkillHeatmap skills={currentResume.skills} />
            ) : (
              <div className="bg-white p-12 rounded-lg shadow-md text-center">
                <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No Skills Added Yet</h3>
                <p className="text-gray-500 mb-4">
                  Add skills in the Resume Editor to see your skill proficiency heatmap
                </p>
                <button
                  onClick={() => setActiveView('editor')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Go to Editor
                </button>
              </div>
            )}
          </div>
        )}

        {activeView === 'versions' && <VersionManager />}

        {activeView === 'tailor' && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-yellow-500" />
              Tailor Resume to Job Description
            </h2>
            <p className="text-gray-600 mb-4">
              Paste a job description below to get AI-powered suggestions for tailoring your resume bullets.
            </p>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              rows={8}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
            />

            <button
              onClick={handleTailorResume}
              disabled={!jobDescription.trim()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Generate Tailoring Suggestions
            </button>

            {tailoringSuggestions.length > 0 && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-lg mb-3 text-blue-900">
                  Suggested Resume Bullets
                </h3>
                <p className="text-sm text-blue-700 mb-3">
                  Use these templates to craft compelling bullets that align with the job description.
                  Replace [placeholders] with specific metrics and details from your experience.
                </p>
                <ul className="space-y-2">
                  {tailoringSuggestions.map((suggestion, index) => (
                    <li
                      key={index}
                      className="p-3 bg-white rounded border border-blue-100 text-gray-800"
                    >
                      • {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Pro Tips for Tailoring
              </h3>
              <ul className="text-sm text-yellow-800 space-y-1 ml-4">
                <li>• Mirror keywords from the job description in your bullets</li>
                <li>• Quantify achievements with specific metrics (%, $, time saved)</li>
                <li>• Start each bullet with a strong action verb</li>
                <li>• Highlight skills and technologies mentioned in the job posting</li>
                <li>• Keep bullets concise (1-2 lines) and focus on impact</li>
                <li>• Save a new version for each job application</li>
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600 text-sm">
            <p>Dynamic Resume Builder - Create impressive, ATS-friendly resumes</p>
            <p className="mt-1">Built with React, TypeScript, and TailwindCSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
