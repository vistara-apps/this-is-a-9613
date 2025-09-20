import { useState, useEffect } from 'react';
import { CustomerArchetype, Experiment, DataConnector } from '@/types';
import { generateId } from '@/lib/utils';

// Mock data for demonstration
const mockArchetypes: CustomerArchetype[] = [
  {
    archetypeId: 'arch-1',
    projectId: 'proj-1',
    name: 'Tech-Savvy Early Adopters',
    description: 'Young professionals who embrace new technology and are willing to pay for innovative solutions.',
    dataPoints: {
      ageRange: '25-35',
      income: '$75k-$150k',
      techSavviness: 'High',
      conversionRate: 0.12,
      avgOrderValue: 145
    }
  },
  {
    archetypeId: 'arch-2',
    projectId: 'proj-1',
    name: 'Budget-Conscious Families',
    description: 'Families looking for cost-effective solutions with proven value.',
    dataPoints: {
      ageRange: '30-45',
      income: '$45k-$85k',
      pricesensitivity: 'High',
      conversionRate: 0.08,
      avgOrderValue: 89
    }
  }
];

const mockExperiments: Experiment[] = [
  {
    experimentId: 'exp-1',
    projectId: 'proj-1',
    name: 'Homepage CTA Button Color',
    hypothesis: 'Changing the CTA button from blue to green will increase conversions by targeting the psychological association of green with "go" and growth.',
    type: 'A/B Test',
    status: 'running',
    startDate: new Date('2024-01-15'),
    priorityScore: 85,
    results: {
      conversionRate: 0.15,
      confidence: 92,
      participants: 1547,
      winner: 'B'
    }
  },
  {
    experimentId: 'exp-2',
    projectId: 'proj-1',
    name: 'Pricing Page Layout',
    hypothesis: 'Moving the most popular plan to the left will increase plan upgrades by leveraging left-to-right reading patterns.',
    type: 'A/B Test',
    status: 'draft',
    priorityScore: 72
  }
];

export function useGrowthPilot() {
  const [archetypes, setArchetypes] = useState<CustomerArchetype[]>(mockArchetypes);
  const [experiments, setExperiments] = useState<Experiment[]>(mockExperiments);
  const [connectors, setConnectors] = useState<DataConnector[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Simulate AI-powered archetype generation
  const generateArchetypes = async (projectId: string) => {
    setIsLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newArchetype: CustomerArchetype = {
      archetypeId: generateId(),
      projectId,
      name: 'AI-Generated Segment',
      description: 'Generated based on your GA4 data patterns and user behavior analysis.',
      dataPoints: {
        confidence: 0.87,
        size: Math.floor(Math.random() * 5000) + 1000,
        conversionRate: Math.random() * 0.2,
        engagementScore: Math.random() * 100
      }
    };

    setArchetypes(prev => [...prev, newArchetype]);
    setIsLoading(false);
    return newArchetype;
  };

  // Simulate AI experiment generation
  const generateExperiments = async (archetype: CustomerArchetype) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const hypotheses = [
      'Personalizing the landing page for this segment will increase engagement',
      'A/B testing the pricing display format will improve conversion rates',
      'Adjusting the onboarding flow will reduce drop-off rates',
      'Testing different messaging approaches will resonate better with this audience'
    ];

    const newExperiment: Experiment = {
      experimentId: generateId(),
      projectId: archetype.projectId,
      name: `${archetype.name} Optimization`,
      hypothesis: hypotheses[Math.floor(Math.random() * hypotheses.length)],
      type: 'A/B Test',
      status: 'draft',
      priorityScore: Math.floor(Math.random() * 40) + 60
    };

    setExperiments(prev => [...prev, newExperiment]);
    setIsLoading(false);
    return newExperiment;
  };

  // Connect to GA4 (simulated)
  const connectGA4 = async (credentials: Record<string, string>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 3000));

    const connector: DataConnector = {
      connectorId: generateId(),
      teamId: 'team-1',
      type: 'GA4',
      credentials,
      status: 'connected'
    };

    setConnectors(prev => [...prev, connector]);
    setIsLoading(false);
    return connector;
  };

  // Update experiment status
  const updateExperiment = (experimentId: string, updates: Partial<Experiment>) => {
    setExperiments(prev => 
      prev.map(exp => 
        exp.experimentId === experimentId 
          ? { ...exp, ...updates }
          : exp
      )
    );
  };

  return {
    archetypes,
    experiments,
    connectors,
    isLoading,
    generateArchetypes,
    generateExperiments,
    connectGA4,
    updateExperiment
  };
}