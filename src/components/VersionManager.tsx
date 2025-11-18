import React, { useState } from 'react';
import { Save, FolderOpen, Trash2, Plus, Briefcase } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import { format } from 'date-fns';

export const VersionManager: React.FC = () => {
  const { versions, createVersion, loadVersion, deleteVersion } = useResumeStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [versionName, setVersionName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  const handleCreateVersion = () => {
    if (versionName.trim()) {
      createVersion(versionName, jobTitle || undefined, company || undefined, jobDescription || undefined);
      setVersionName('');
      setJobTitle('');
      setCompany('');
      setJobDescription('');
      setShowCreateModal(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <FolderOpen className="w-6 h-6" />
          Version History
        </h2>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Save Version
        </button>
      </div>

      {versions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Save className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No saved versions yet. Create your first version to track changes!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {versions.map((version) => (
            <div key={version.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{version.versionName}</h3>
                  {(version.jobTitle || version.company) && (
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <Briefcase className="w-4 h-4" />
                      <span>
                        {version.jobTitle}
                        {version.company && ` at ${version.company}`}
                      </span>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Created {format(new Date(version.createdAt), 'MMM dd, yyyy h:mm a')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => loadVersion(version.id)}
                    className="text-blue-600 hover:text-blue-800 transition-colors"
                    title="Load this version"
                  >
                    <FolderOpen className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete version "${version.versionName}"?`)) {
                        deleteVersion(version.id);
                      }
                    }}
                    className="text-red-600 hover:text-red-800 transition-colors"
                    title="Delete this version"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Save New Version</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Version Name *
                </label>
                <input
                  type="text"
                  value={versionName}
                  onChange={(e) => setVersionName(e.target.value)}
                  placeholder="e.g., Software Engineer at Google"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Title (Optional)
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g., Senior Software Engineer"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company (Optional)
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Google"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job Description (Optional)
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description here for future reference..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCreateVersion}
                disabled={!versionName.trim()}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Save Version
              </button>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setVersionName('');
                  setJobTitle('');
                  setCompany('');
                  setJobDescription('');
                }}
                className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
