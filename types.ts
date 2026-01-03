
export type LanguageLevel = 'Simple' | 'Moderate' | 'Advanced';

export interface UserInput {
  idea: string;
  contentType: string;
  audience: string;
  tone: string;
  languageLevel: LanguageLevel;
  includeImage: boolean;
}

export interface GeneratedContent {
  outline: string;
  fullContent: string;
  enhancements: string;
  imageUrl?: string;
}

export enum ContentStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
