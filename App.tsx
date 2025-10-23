
import React, { useState, useCallback } from 'react';
import IdeaForm from './components/IdeaForm';
import SocialPostCard from './components/SocialPostCard';
import { GeneratedContent, Tone, PlatformKey } from './types';
import { generateSocialMediaContent } from './services/geminiService';
import { PLATFORMS } from './constants';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = useCallback(async (idea: string, tone: Tone) => {
    setIsLoading(true);
    setError(null);
    setHasGenerated(true);

    try {
      const result = await generateSocialMediaContent(idea, tone);
      setContent(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setContent(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-8 flex flex-col">
      <div className="container mx-auto max-w-7xl flex-grow">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 pb-2">
            AI Social Content Generator
          </h1>
          <p className="text-slate-400 mt-2 text-lg">
            Turn one idea into tailored posts for all your social platforms, complete with unique images.
          </p>
        </header>

        <main>
          <div className="mb-12">
            <IdeaForm onSubmit={handleGenerate} isLoading={isLoading} />
          </div>

          {error && (
            <div className="text-center my-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg max-w-2xl mx-auto">
              <p className="font-bold">Generation Failed</p>
              <p className="text-sm">{error}</p>
            </div>
          )}

          {hasGenerated && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PLATFORMS.map(platform => (
                    <SocialPostCard 
                        key={platform.key}
                        platform={platform}
                        post={content ? content[platform.key as PlatformKey] : null}
                        isLoading={isLoading}
                    />
                ))}
             </div>
          )}
        </main>
      </div>
      <footer className="text-center py-8 text-slate-500 text-sm mt-12">
        <p>&copy; 2025 AI Social Content Generator - <a href="https://pranavarya.in" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-300 transition-colors">Pranav Arya</a>. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
