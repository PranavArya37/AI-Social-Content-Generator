// FIX: Import React to fix 'Cannot find namespace React' error.
import React from 'react';

export enum Tone {
  Professional = 'Professional',
  Witty = 'Witty',
  Urgent = 'Urgent',
  Inspirational = 'Inspirational',
  Casual = 'Casual'
}

export enum PlatformKey {
    LinkedIn = 'linkedin',
    Twitter = 'twitter',
    Instagram = 'instagram'
}

export interface SocialPost {
  text: string;
  imageUrl: string;
}

export interface GeneratedContent {
  [PlatformKey.LinkedIn]: SocialPost;
  [PlatformKey.Twitter]: SocialPost;
  [PlatformKey.Instagram]: SocialPost;
}

export type AspectRatio = "1:1" | "16:9" | "4:3" | "3:4" | "9:16";

export interface Platform {
    key: PlatformKey;
    name: string;
    aspectRatio: AspectRatio;
    icon: React.ReactNode;
}