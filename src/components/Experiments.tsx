import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGrowthPilot } from '@/hooks/useGrowthPilot';
import { FlaskConical, Play, Pause, TrendingUp, Users, Calendar, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

const statusColors = {
  draft: 'bg-gray-600',
  running: 'bg-green-600',
  completed: 'bg-blue-600',
  paused: 'bg-yellow-600'
};

const statusIcons = {
  draft: FlaskConical,
  running: Play,
  completed: Award,
  paused: Pause
};

export function Experiments() {
  const { experiments, updateExperiment } = useGrowthPilot();
  const [activeTab, setActiveTab] = useState('all');

  const filteredExperiments = experiments.filter(exp => 
    activeTab === 'all' || exp.status === activeTab
  );

  const handleStatusChange = (experimentId: string, newStatus: any) => {
    updateExperiment(experimentId, { 
      status: newStatus,
      startDate: newStatus === 'running' ? new Date() : undefined
    });
  };

  const getPriorityColor = (score: number) => {
    if (score >= 80) return 'text-red-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Experiments</h1>
          <p className="text-gray-400">Manage and track your growth experiments</p>
        </div>
        <Button className="flex items-center space-x-2">
          <FlaskConical className="w-4 h-4" />
          <span>Create Experiment</span>
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({experiments.length})</TabsTrigger>
          <TabsTrigger value="draft">Draft ({experiments.filter(e => e.status === 'draft').length})</TabsTrigger>
          <TabsTrigger value="running">Running ({experiments.filter(e => e.status === 'running').length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({experiments.filter(e => e.status === 'completed').length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredExperiments.map((experiment) => {
            const StatusIcon = statusIcons[experiment.status];
            
            return (
              <Card key={experiment.experimentId}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={cn(
                        "p-2 rounded-lg",
                        statusColors[experiment.status]
                      )}>
                        <StatusIcon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-white">{experiment.name}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                          <span className="capitalize">{experiment.status}</span>
                          <span>{experiment.type}</span>
                          <span className={getPriorityColor(experiment.priorityScore)}>
                            Priority: {experiment.priorityScore}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      {experiment.status === 'draft' && (
                        <Button 
                          size="sm" 
                          onClick={() => handleStatusChange(experiment.experimentId, 'running')}
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Start
                        </Button>
                      )}
                      {experiment.status === 'running' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStatusChange(experiment.experimentId, 'paused')}
                        >
                          <Pause className="w-4 h-4 mr-1" />
                          Pause
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-white mb-2">Hypothesis</h4>
                    <p className="text-gray-300 text-sm">{experiment.hypothesis}</p>
                  </div>

                  {experiment.results && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-800 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <div>
                          <p className="text-xs text-gray-400">Conversion Rate</p>
                          <p className="text-sm font-medium text-white">
                            {(experiment.results.conversionRate * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-blue-500" />
                        <div>
                          <p className="text-xs text-gray-400">Confidence</p>
                          <p className="text-sm font-medium text-white">
                            {experiment.results.confidence}%
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-purple-500" />
                        <div>
                          <p className="text-xs text-gray-400">Participants</p>
                          <p className="text-sm font-medium text-white">
                            {experiment.results.participants.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <div>
                          <p className="text-xs text-gray-400">Winner</p>
                          <p className="text-sm font-medium text-white">
                            Variant {experiment.results.winner || 'TBD'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {experiment.startDate && (
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Started: {experiment.startDate.toLocaleDateString()}
                        {experiment.endDate && ` - Ended: ${experiment.endDate.toLocaleDateString()}`}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}

          {filteredExperiments.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FlaskConical className="w-12 h-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">
                  No {activeTab !== 'all' ? activeTab : ''} experiments found
                </h3>
                <p className="text-gray-400 text-center mb-4">
                  {activeTab === 'all' 
                    ? 'Create your first experiment to start optimizing your growth'
                    : `No experiments in ${activeTab} status`
                  }
                </p>
                <Button>
                  <FlaskConical className="w-4 h-4 mr-2" />
                  Create Experiment
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}