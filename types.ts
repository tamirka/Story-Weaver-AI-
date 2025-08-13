

export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export interface Message {
  id: string;
  role: Role;
  text: string;
}

export type Genre = 'creative' | 'fantasy' | 'sci_fi' | 'horror' | 'romance';

// Mock type for Chat to remove @google/genai dependency for the demo.
export type Chat = object;
