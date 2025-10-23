
import React from 'react';
import { Platform, SocialPost } from '../types';

interface SocialPostCardProps {
  platform: Platform;
  post: SocialPost | null;
  isLoading: boolean;
}

const SkeletonLoader: React.FC<{ aspectRatio: string }> = ({ aspectRatio }) => (
    <div className="animate-pulse space-y-4">
        <div className={`w-full bg-slate-700 rounded-lg`} style={{ aspectRatio }}></div>
        <div className="space-y-2">
            <div className="h-4 bg-slate-700 rounded w-full"></div>
            <div className="h-4 bg-slate-700 rounded w-5/6"></div>
            <div className="h-4 bg-slate-700 rounded w-3/4"></div>
        </div>
    </div>
);

const SocialPostCard: React.FC<SocialPostCardProps> = ({ platform, post, isLoading }) => {
  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 animate-fade-in">
      <div className="p-5">
        <div className="flex items-center space-x-3 mb-4">
          {platform.icon}
          <h3 className="text-2xl font-bold text-slate-100">{platform.name}</h3>
        </div>
        
        {isLoading ? (
            <SkeletonLoader aspectRatio={platform.aspectRatio.replace(':', ' / ')} />
        ) : post ? (
          <div className="space-y-4">
            <img src={post.imageUrl} alt={`Generated for ${platform.name}`} className="w-full object-cover rounded-lg" />
            <p className="text-slate-300 whitespace-pre-wrap">{post.text}</p>
          </div>
        ) : (
            <div className="text-center py-10 text-slate-500">
                <p>Content will appear here...</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default SocialPostCard;
