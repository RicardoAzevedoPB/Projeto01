
export interface Verse {
  reference: string;
  text: string;
  book?: string;
  chapter?: number;
  verse?: number;
}

export interface SearchResult {
  answer: string;
  sources: { title: string; uri: string }[];
}

export enum AppTab {
  HOME = 'home',
  SEARCH = 'search',
  LIBRARY = 'library',
  SETTINGS = 'settings'
}
