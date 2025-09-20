export interface User {
  userId: string;
  email: string;
  teamId: string;
  role: 'admin' | 'member';
  createdAt: Date;
}

export interface Team {
  teamId: string;
  name: string;
  createdAt: Date;
}

export interface Project {
  projectId: string;
  teamId: string;
  name: string;
  createdAt: Date;
}

export interface CustomerArchetype {
  archetypeId: string;
  projectId: string;
  name: string;
  description: string;
  dataPoints: Record<string, any>;
}

export interface Experiment {
  experimentId: string;
  projectId: string;
  name: string;
  hypothesis: string;
  type: 'A/B Test' | 'Feature Flag' | 'Multivariate' | 'Personalization';
  status: 'draft' | 'running' | 'completed' | 'paused';
  startDate?: Date;
  endDate?: Date;
  results?: ExperimentResults;
  priorityScore: number;
}

export interface ExperimentResults {
  conversionRate: number;
  confidence: number;
  participants: number;
  winner?: 'A' | 'B' | 'inconclusive';
}

export interface DataConnector {
  connectorId: string;
  teamId: string;
  type: 'GA4' | 'HubSpot' | 'Segment';
  credentials: Record<string, string>;
  status: 'connected' | 'disconnected' | 'error';
}