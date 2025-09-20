import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGrowthPilot } from '@/hooks/useGrowthPilot';
import { Users, TrendingUp, DollarSign, Target, Plus, Sparkles } from 'lucide-react';

export function CustomerArchetypes() {
  const { archetypes, isLoading, generateArchetypes, generateExperiments } = useGrowthPilot();
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);

  const handleGenerateArchetype = async () => {
    await generateArchetypes('proj-1');
  };

  const handleGenerateExperiment = async (archetype: any) => {
    setGeneratingFor(archetype.archetypeId);
    await generateExperiments(archetype);
    setGeneratingFor(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Customer Archetypes</h1>
          <p className="text-gray-400">AI-identified customer segments based on your data</p>
        </div>
        <Button onClick={handleGenerateArchetype} disabled={isLoading} className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4" />
          <span>{isLoading ? 'Generating...' : 'Generate New Archetype'}</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {archetypes.map((archetype) => (
          <Card key={archetype.archetypeId} className="relative">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-500" />
                <span>{archetype.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300 text-sm">{archetype.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                {archetype.dataPoints.conversionRate && (
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-green-500" />
                    <div>
                      <p className="text-xs text-gray-400">Conversion Rate</p>
                      <p className="text-sm font-medium text-white">
                        {(archetype.dataPoints.conversionRate * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                )}
                
                {archetype.dataPoints.avgOrderValue && (
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-yellow-500" />
                    <div>
                      <p className="text-xs text-gray-400">Avg Order Value</p>
                      <p className="text-sm font-medium text-white">
                        ${archetype.dataPoints.avgOrderValue}
                      </p>
                    </div>
                  </div>
                )}
                
                {archetype.dataPoints.size && (
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-purple-500" />
                    <div>
                      <p className="text-xs text-gray-400">Segment Size</p>
                      <p className="text-sm font-medium text-white">
                        {archetype.dataPoints.size.toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}
                
                {archetype.dataPoints.confidence && (
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-orange-500" />
                    <div>
                      <p className="text-xs text-gray-400">AI Confidence</p>
                      <p className="text-sm font-medium text-white">
                        {(archetype.dataPoints.confidence * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-700">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleGenerateExperiment(archetype)}
                  disabled={generatingFor === archetype.archetypeId}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {generatingFor === archetype.archetypeId 
                    ? 'Generating Experiment...' 
                    : 'Generate Experiment'
                  }
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add New Archetype Card */}
        <Card className="border-dashed border-gray-600">
          <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] space-y-4">
            <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
              <Plus className="w-6 h-6 text-gray-400" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-white mb-2">Generate New Archetype</h3>
              <p className="text-sm text-gray-400 mb-4">
                Use AI to discover new customer segments from your data
              </p>
              <Button onClick={handleGenerateArchetype} disabled={isLoading}>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate with AI
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}