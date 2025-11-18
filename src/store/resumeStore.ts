import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Resume, ResumeVersion, TemplateType } from '../types/resume';

interface ResumeState {
  currentResume: Resume | null;
  versions: ResumeVersion[];

  // Actions
  setResume: (resume: Resume) => void;
  updateResume: (updates: Partial<Resume>) => void;
  createVersion: (versionName: string, jobTitle?: string, company?: string, jobDescription?: string) => void;
  loadVersion: (versionId: string) => void;
  deleteVersion: (versionId: string) => void;
  setTemplate: (template: TemplateType) => void;
  exportToJSON: () => string;
  importFromJSON: (json: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

const createDefaultResume = (): Resume => ({
  id: generateId(),
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  template: 'modern',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

export const useResumeStore = create<ResumeState>()(
  persist(
    (set, get) => ({
      currentResume: createDefaultResume(),
      versions: [],

      setResume: (resume) => set({ currentResume: resume }),

      updateResume: (updates) => set((state) => ({
        currentResume: state.currentResume
          ? { ...state.currentResume, ...updates, updatedAt: new Date().toISOString() }
          : null,
      })),

      createVersion: (versionName, jobTitle, company, jobDescription) => {
        const state = get();
        if (!state.currentResume) return;

        const version: ResumeVersion = {
          id: generateId(),
          resumeId: state.currentResume.id,
          versionName,
          jobTitle,
          company,
          jobDescription,
          tailoredChanges: [],
          data: JSON.parse(JSON.stringify(state.currentResume)), // Deep clone
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          versions: [...state.versions, version],
        }));
      },

      loadVersion: (versionId) => {
        const state = get();
        const version = state.versions.find((v) => v.id === versionId);
        if (version) {
          set({ currentResume: JSON.parse(JSON.stringify(version.data)) });
        }
      },

      deleteVersion: (versionId) => {
        set((state) => ({
          versions: state.versions.filter((v) => v.id !== versionId),
        }));
      },

      setTemplate: (template) => {
        set((state) => ({
          currentResume: state.currentResume
            ? { ...state.currentResume, template, updatedAt: new Date().toISOString() }
            : null,
        }));
      },

      exportToJSON: () => {
        const state = get();
        return JSON.stringify(
          {
            resume: state.currentResume,
            versions: state.versions,
          },
          null,
          2
        );
      },

      importFromJSON: (json) => {
        try {
          const data = JSON.parse(json);
          set({
            currentResume: data.resume,
            versions: data.versions || [],
          });
        } catch (error) {
          console.error('Failed to import JSON:', error);
        }
      },
    }),
    {
      name: 'resume-storage',
    }
  )
);
