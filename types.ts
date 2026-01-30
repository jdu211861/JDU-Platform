export type Language = 'ja' | 'uz' | 'ru';

export interface Project {
  id: string;
  title: string;
  category: Category;
  summary: string;
  description: string;
  imageUrl: string;
  author: string;
  year: number;
  techStack: string[];
  link?: string;
  featured?: boolean;
}

export type Category = 'Web' | 'Mobile' | 'AI' | 'IoT' | 'Game';

export interface Comment {
  id: string;
  projectId: string;
  text: string;
  author: string;
  timestamp: number;
}

export interface Translations {
  landingTitle: string;
  landingSubtitle: string;
  enterPlatform: string;
  dashboard: string;
  projects: string;
  categories: string;
  stats: string;
  totalProjects: string;
  activeDevelopers: string;
  technologies: string;
  searchPlaceholder: string;
  allCategories: string;
  readMore: string;
  back: string;
  comments: string;
  addComment: string;
  submit: string;
  noComments: string;
  projectLink: string;
  author: string;
  aiInsight: string;
  aiAnalyze: string;
  analyzing: string;
  // New translations
  createProject: string;
  projectTitle: string;
  projectSummary: string;
  projectDescription: string;
  projectCategory: string;
  techStack: string;
  projectImage: string;
  uploadImage: string;
  create: string;
  cancel: string;
  imageRequired: string;
  fillAllFields: string;
}

export const CATEGORIES: Category[] = ['Web', 'Mobile', 'AI', 'IoT', 'Game'];