import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import ProjectModal from './components/ProjectModal';
import { TRANSLATIONS } from './constants';
import { Language, Project } from './types';

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [language, setLanguage] = useState<Language>('uz'); // Defaulting to Uzbek as per context
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const t = TRANSLATIONS[language];

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-jdu-dark text-gray-100 font-sans selection:bg-jdu-primary selection:text-white">
      
      {!hasEntered ? (
        <LandingPage translations={t} onEnter={() => setHasEntered(true)} />
      ) : (
        <div className="flex flex-col min-h-screen">
          
          {/* Platform Header */}
          <header className="sticky top-0 z-40 w-full backdrop-blur-lg bg-jdu-dark/80 border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => setHasEntered(false)}>
                <div className="w-8 h-8 bg-gradient-to-br from-jdu-primary to-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
                  J
                </div>
                <span className="font-bold text-lg tracking-tight hidden sm:block">JDU Platform</span>
              </div>

              <div className="flex items-center gap-4">
                 {/* Language Switcher */}
                <div className="flex items-center bg-gray-800 rounded-lg p-1 border border-gray-700">
                    {(['uz', 'ja', 'ru'] as Language[]).map((lang) => (
                        <button
                            key={lang}
                            onClick={() => setLanguage(lang)}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors uppercase ${
                                language === lang 
                                ? 'bg-gray-700 text-white shadow-sm' 
                                : 'text-gray-400 hover:text-gray-200'
                            }`}
                        >
                            {lang}
                        </button>
                    ))}
                </div>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
            <Dashboard 
                translations={t} 
                onProjectClick={setSelectedProject} 
            />
          </main>

          {/* Footer */}
          <footer className="border-t border-gray-800 py-8 mt-8 bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
                <p>&copy; 2024 JDU Digital Projects Platform. Student works.</p>
            </div>
          </footer>

        </div>
      )}

      {/* Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          translations={t}
          language={language}
          onClose={() => setSelectedProject(null)}
        />
      )}

    </div>
  );
}

export default App;