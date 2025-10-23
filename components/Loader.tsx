
import React from 'react';

const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-purple"></div>
    <p className="text-lg text-slate-300">Generating Content...</p>
    <p className="text-sm text-slate-400">This may take a moment, especially the images!</p>
  </div>
);

export default Loader;
