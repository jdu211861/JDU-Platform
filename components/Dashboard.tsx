import React, { useState, useMemo, useEffect } from 'react';
import { Project, Translations, Category, CATEGORIES } from '../types';
import ProjectCard from './ProjectCard';
import { getProjects } from '../services/storageService';
import AddProjectModal from './AddProjectModal';

interface DashboardProps {
  translations: Translations;
  onProjectClick: (project: Project) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ translations, onProjectClick }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Load projects from storage on mount
  useEffect(() => {
    setProjects(getProjects());
  }, []);

  const refreshProjects = () => {
    setProjects(getProjects());
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.summary.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm, projects]);

  // Statistics
  const totalProjects = projects.length;
  const categoriesCount = new Set(projects.map(p => p.category)).size;
  const developersCount = new Set(projects.map(p => p.author)).size;

  return (
    <div className="w-full h-full flex flex-col gap-8">
      
      {/* Top Section: Stats & Feature Highlight */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Stats Panel */}
        <div className="lg:col-span-1 bg-gray-800 rounded-2xl border border-gray-700 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-6 bg-jdu-primary rounded-full"></span>
                {translations.stats}
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-400 text-sm">{translations.totalProjects}</span>
                <span className="text-2xl font-mono text-white">{totalProjects}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-400 text-sm">{translations.activeDevelopers}</span>
                <span className="text-2xl font-mono text-white">{developersCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">{translations.categories}</span>
                <span className="text-2xl font-mono text-white">{categoriesCount}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-700 text-xs text-gray-500">
            System Status: <span className="text-green-400">Online</span>
          </div>
        </div>

        {/* Featured Banner / Info */}
        <div className="lg:col-span-3 bg-gradient-to-r from-jdu-primary to-purple-600 rounded-2xl p-8 relative overflow-hidden flex items-center">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-white/5 skew-x-12 transform translate-x-20"></div>
            <div className="relative z-10 max-w-lg">
                <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white mb-3 border border-white/30">
                    JDU Showcase 2024
                </span>
                <h2 className="text-3xl font-bold text-white mb-2">{translations.landingTitle}</h2>
                <p className="text-indigo-100">{translations.landingSubtitle}</p>
            </div>
        </div>
      </div>

      {/* Controls: Search, Filter & Add Button */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center sticky top-20 z-30 py-2 bg-jdu-dark/95 backdrop-blur-xl border-y border-gray-800 -mx-4 px-4 md:-mx-8 md:px-8">
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide flex-grow md:flex-grow-0">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeCategory === 'All' ? 'bg-white text-gray-900 shadow-lg' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {translations.allCategories}
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat ? 'bg-white text-gray-900 shadow-lg' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-grow md:w-64">
              <input 
                  type="text" 
                  placeholder={translations.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:ring-2 focus:ring-jdu-primary focus:border-transparent transition-all outline-none"
              />
              <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-jdu-primary hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            {translations.createProject}
          </button>
        </div>
      </div>

      {/* Projects Grid - Simple, Consistent, Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProjects.map((project) => (
            <ProjectCard
                key={project.id}
                project={project}
                translations={translations}
                onClick={onProjectClick}
            />
        ))}
        {filteredProjects.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500">
                No projects found matching your criteria.
            </div>
        )}
      </div>

      {/* Add Project Modal */}
      {isAddModalOpen && (
        <AddProjectModal
          translations={translations}
          onClose={() => setIsAddModalOpen(false)}
          onProjectAdded={refreshProjects}
        />
      )}

    </div>
  );
};

export default Dashboard;