
import React, { useState } from 'react';
import { Tone } from '../types';
import { TONES } from '../constants';

interface IdeaFormProps {
  onSubmit: (idea: string, tone: Tone) => void;
  isLoading: boolean;
}

const IdeaForm: React.FC<IdeaFormProps> = ({ onSubmit, isLoading }) => {
  const [idea, setIdea] = useState('');
  const [tone, setTone] = useState<Tone>(Tone.Professional);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idea.trim() && !isLoading) {
      onSubmit(idea, tone);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6">
      <div>
        <label htmlFor="idea" className="block text-lg font-medium text-slate-300 mb-2">
          Your Content Idea
        </label>
        <textarea
          id="idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="e.g., Launching a new eco-friendly water bottle..."
          className="w-full h-32 p-4 bg-slate-800 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-brand-purple transition duration-200 resize-none"
          required
          disabled={isLoading}
        />
      </div>
      <div>
        <label className="block text-lg font-medium text-slate-300 mb-2">
          Select a Tone
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {TONES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              disabled={isLoading}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition duration-200 ease-in-out ${
                tone === t
                  ? 'bg-brand-purple text-white ring-2 ring-offset-2 ring-offset-slate-900 ring-brand-purple'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading || !idea.trim()}
        className="w-full flex items-center justify-center bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate Content ✨'
        )}
      </button>
    </form>
  );
};

export default IdeaForm;
