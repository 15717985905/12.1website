export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string;
  tags: string[];
}

export interface ResearchItem {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  citations: number;
  imageUrl: string;
  bullets: string[];
  tags: string[];
}

export interface Story {
  id: string;
  date: string;
  title: string;
  content: string;
  mood?: string;
}

export interface DownloadItem {
  id: string;
  name: string;
  type: string;
  size: string;
  description: string;
  url: string; // Mock URL
}

export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  RESEARCH = 'research',
  STORY = 'story',
  DOWNLOADS = 'downloads',
  CONTACT = 'contact',
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}