import React from 'react';
import { Project, Translations } from '../types';

interface ProjectCardProps {
  project: Project;
  translations: Translations;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, translations, onClick }) => {
  // Dynamic color coding based on category
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Web': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'AI': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'Mobile': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'IoT': return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'Game': return 'bg-red-500/20 text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <div 
      className="group relative overflow-hidden rounded-xl bg-jdu-card border border-gray-700 hover:border-jdu-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-jdu-primary/10 cursor-pointer flex flex-col h-full"
      onClick={() => onClick(project)}
    >
      <div className="relative h-48 w-full flex-shrink-0 overflow-hidden bg-gray-800">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-semibold rounded-md border backdrop-blur-md ${getCategoryColor(project.category)}`}>
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col flex-grow p-5">
        <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xl font-bold text-white group-hover:text-jdu-primary transition-colors line-clamp-1">{project.title}</h3>
            {project.featured && (
                <span className="text-yellow-400">★</span>
            )}
        </div>
        <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-grow">{project.summary}</p>
        
        <div className="mt-auto pt-4 border-t border-gray-700 flex justify-between items-center text-xs text-gray-500">
            <span>{project.author}</span>
            <span className="group-hover:translate-x-1 transition-transform text-jdu-primary font-medium flex items-center gap-1">
                {translations.readMore} &rarr;
            </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;