import React, { useState, useEffect } from 'react';
import { Project, Translations, Comment } from '../types';
import { getComments, addComment } from '../services/storageService';
import { analyzeProject } from '../services/geminiService';

interface ProjectModalProps {
  project: Project;
  translations: Translations;
  language: string;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, translations, language, onClose }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    setComments(getComments(project.id));
    setAiAnalysis(null);
  }, [project.id]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const added = addComment(project.id, newComment);
    setComments([...comments, added]);
    setNewComment('');
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const result = await analyzeProject(project, language);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 rounded-2xl border border-gray-700 shadow-2xl flex flex-col md:flex-row">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        {/* Left Column: Image & Quick Info */}
        <div className="w-full md:w-2/5 h-64 md:h-auto relative bg-gray-800">
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent p-6">
            <h2 className="text-3xl font-bold text-white mb-1">{project.title}</h2>
            <p className="text-jdu-secondary font-medium">{project.category} • {project.year}</p>
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="w-full md:w-3/5 p-6 md:p-8 bg-gray-900">
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">{translations.technologies}</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map(tech => (
                <span key={tech} className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-xs text-gray-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              {project.description}
            </p>
            {project.link && (
                <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-jdu-primary hover:text-indigo-400 font-medium transition-colors"
                >
                    {translations.projectLink}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
            )}
          </div>

          {/* AI Section */}
          <div className="mb-8 p-4 rounded-xl bg-indigo-900/20 border border-indigo-500/30">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-indigo-300 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    {translations.aiInsight}
                </h3>
                {!aiAnalysis && (
                    <button 
                        onClick={handleAnalyze} 
                        disabled={isAnalyzing}
                        className="text-xs px-3 py-1 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white rounded transition-colors"
                    >
                        {isAnalyzing ? translations.analyzing : translations.aiAnalyze}
                    </button>
                )}
            </div>
            {aiAnalysis ? (
                <div className="text-sm text-indigo-100 italic animate-fadeIn">
                    "{aiAnalysis}"
                </div>
            ) : (
                <p className="text-xs text-indigo-400/60">
                    Use AI to get a technical assessment of this project.
                </p>
            )}
          </div>

          {/* Comments Section */}
          <div className="border-t border-gray-800 pt-6">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">{translations.comments}</h3>
            
            <div className="max-h-48 overflow-y-auto mb-4 space-y-3 pr-2 custom-scrollbar">
              {comments.length === 0 ? (
                <p className="text-gray-500 text-sm italic">{translations.noComments}</p>
              ) : (
                comments.map(comment => (
                  <div key={comment.id} className="bg-gray-800 p-3 rounded-lg border border-gray-700/50">
                    <p className="text-gray-300 text-sm">{comment.text}</p>
                    <span className="text-gray-500 text-xs mt-1 block">
                      {new Date(comment.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handlePostComment} className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder={translations.addComment}
                className="flex-grow bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-jdu-primary transition-colors"
              />
              <button 
                type="submit"
                disabled={!newComment.trim()}
                className="bg-jdu-primary hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                {translations.submit}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectModal;