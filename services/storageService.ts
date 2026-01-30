import { Comment, Project } from '../types';
import { MOCK_PROJECTS } from '../constants';

const COMMENTS_KEY = 'jdu_platform_comments';
const PROJECTS_KEY = 'jdu_platform_projects';

// --- Comments Logic ---

export const getComments = (projectId: string): Comment[] => {
  try {
    const data = localStorage.getItem(COMMENTS_KEY);
    if (!data) return [];
    const allComments: Record<string, Comment[]> = JSON.parse(data);
    return allComments[projectId] || [];
  } catch (e) {
    console.error('Error reading comments', e);
    return [];
  }
};

export const addComment = (projectId: string, text: string): Comment => {
  const newComment: Comment = {
    id: Date.now().toString(),
    projectId,
    text,
    author: 'Guest User', // No auth, so everyone is Guest
    timestamp: Date.now(),
  };

  try {
    const data = localStorage.getItem(COMMENTS_KEY);
    const allComments: Record<string, Comment[]> = data ? JSON.parse(data) : {};
    
    if (!allComments[projectId]) {
      allComments[projectId] = [];
    }
    
    allComments[projectId].push(newComment);
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(allComments));
  } catch (e) {
    console.error('Error saving comment', e);
  }

  return newComment;
};

// --- Projects Logic ---

export const getProjects = (): Project[] => {
  try {
    const data = localStorage.getItem(PROJECTS_KEY);
    if (!data) {
        // Initialize with mock data if storage is empty
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(MOCK_PROJECTS));
        return MOCK_PROJECTS;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error('Error reading projects', e);
    return MOCK_PROJECTS;
  }
};

export const createProject = (projectData: Omit<Project, 'id' | 'year'>): Project => {
    try {
        const projects = getProjects();
        const newProject: Project = {
            ...projectData,
            id: Date.now().toString(),
            year: new Date().getFullYear(),
        };
        const updated = [newProject, ...projects];
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(updated));
        return newProject;
    } catch(e) {
        console.error('Error creating project', e);
        throw e;
    }
};