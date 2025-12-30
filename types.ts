
export enum ViewType {
  CHAT = 'CHAT',
  SCRIPTS = 'SCRIPTS',
  MATERIALS = 'MATERIALS',
  KNOWLEDGE = 'KNOWLEDGE'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export interface OrderFlowMaterial {
  id: string;
  title: string;
  category: string;
  content: string;
  date: string;
}

export interface KnowledgeCategory {
  id: string;
  label: string;
  icon: string;
}

export interface KnowledgeItem {
  id: string;
  category: string;
  title: string;
  content: string;
  tags: string[];
}
