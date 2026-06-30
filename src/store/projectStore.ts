import { create } from 'zustand';

import { Project } from '../features/auth/types/auth.types';

interface ProjectState {
  projects: Project[];
  selectedProjectId: number | null;
  setProjects: (projects: Project[]) => void;
  setSelectedProjectId: (projectId: number | null) => void;
  getSelectedProject: () => Project | null;
  reset: () => void;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  selectedProjectId: null,

  setProjects(projects) {
    set({ projects });
  },

  setSelectedProjectId(projectId) {
    set({ selectedProjectId: projectId });
  },

  getSelectedProject() {
    const { projects, selectedProjectId } = get();
    return projects.find((project) => project.id === selectedProjectId) ?? null;
  },

  reset() {
    set({ projects: [], selectedProjectId: null });
  },
}));
