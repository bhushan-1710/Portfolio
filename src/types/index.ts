/**
 * types/index.ts
 * Shared TypeScript interfaces for the Motion-First Portfolio system.
 */

export type QualityTier = 'HIGH' | 'MEDIUM' | 'LOW' | 'MOBILE';

export type ShotIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type StationIndex = ShotIndex;

export interface ShotDef {
  index: number;
  shotId: string;
  label: string;
  title: string;
  rangeStart: number;
  rangeEnd: number;
}
export type Station = ShotDef;

export interface Project {
  number: string;
  title: string;
  status?: 'Featured' | 'In Progress';
  category?: string;
  client?: string;
  year?: string;
  role: string;
  description: string;
  outcome?: string;
  url: string;
  atmosphere?: string;
  metrics?: { label: string; value: string }[];
  tags?: string[];
}

export interface ProcessStep {
  number: string;
  stageName?: string;
  title: string;
  description: string;
  deliverables?: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  capabilities: string[];
  isSecondary?: boolean;
}
