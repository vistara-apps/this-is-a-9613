import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, Eye, Plus, Target, TrendingUp, Users } from 'lucide-react';

const mockPlaybooks = [
  {
    id: 'pb-1',
    title: 'Q1 2024 Growth Strategy',
    description: 'Comprehensive growth strategy based on customer archetype analysis and experiment results',
    generatedDate: new Date('2024-01-15'),
    sections: ['Customer Insights', 'Experiment Results', 'Recommendations', 'Action Plan'],
    status: 'completed'
  },
  {
    id: 'pb-2',
    title: 'Mobile Conversion Optimization',
    description: 'Focused playbook for improving mobile user experience and conversion rates',
    generatedDate: new Date('2024-01-10'),
    sections: ['Mobile Analytics', 'User Journey Analysis', 'Optimization Opportunities'],
    status: 'draft'
  }
];

export function Playbooks() {
  const handleGeneratePlaybook = () => {
    // This would trigger AI-powered playbook generation
    console.log('Generating new playbook...');
  };

  const handleViewPlaybook = (playbookId: string) => {
    console.log('Viewing playbook:', playbookId);
  };

  const handleDownloadPlaybook = (playbookId: string) => {
    console.log('Downloading playbook:', playbookId);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Growth Playbooks</h1>
          <p className="text-gray-400">AI-generated strategy documents from your experiment insights</p>
        </div>
        <Button onClick={handleGeneratePlaybook} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Generate Playbook</span>
        </Button>
      </div>

      {/* Playbook Generation Options */}
      <Card>
        <CardHeader>
          <CardTitle className="text-white">Quick Playbook Generation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <Target className="w-8 h-8 text-blue-500" />
              <div className="text-center">
                <h3 className="font-medium text-white">Conversion Optimization</h3>
                <p className="text-xs text-gray-400">Focus on improving conversion rates</p>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <Users className="w-8 h-8 text-green-500" />
              <div className="text-center">
                <h3 className="font-medium text-white">Customer Retention</h3>
                <p className="text-xs text-gray-400">Strategies for keeping customers engaged</p>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
              <TrendingUp className="w-8 h-8 text-purple-500" />
              <div className="text-center">
                <h3 className="font-medium text-white">Growth Acceleration</h3>
                <p className="text-xs text-gray-400">Comprehensive growth strategies</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Existing Playbooks */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Your Playbooks</h2>
        
        {mockPlaybooks.map((playbook) => (
          <Card key={playbook.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-900 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <CardTitle className="text-white">{playbook.title}</CardTitle>
                    <p className="text-gray-400 text-sm mt-1">{playbook.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-gray-400">
                        Generated: {playbook.generatedDate.toLocaleDateString()}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        playbook.status === 'completed' 
                          ? 'bg-green-900 text-green-300' 
                          : 'bg-yellow-900 text-yellow-300'
                      }`}>
                        {playbook.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleViewPlaybook(playbook.id)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleDownloadPlaybook(playbook.id)}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div>
                <h4 className="font-medium text-white mb-2">Sections Included:</h4>
                <div className="flex flex-wrap gap-2">
                  {playbook.sections.map((section, index) => (
                    <span 
                      key={index}
                      className="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded"
                    >
                      {section}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Empty State */}
        {mockPlaybooks.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No playbooks yet</h3>
              <p className="text-gray-400 text-center mb-4">
                Generate your first AI-powered growth playbook from your experiment data
              </p>
              <Button onClick={handleGeneratePlaybook}>
                <Plus className="w-4 h-4 mr-2" />
                Generate First Playbook
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Playbook Features */}
      <Card>
        <CardHeader>
          <CardTitle className="text-white">What's in a GrowthPilot Playbook?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-white mb-3">Customer Insights</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Detailed archetype analysis</li>
                <li>• Behavioral patterns and preferences</li>
                <li>• Segmentation recommendations</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-white mb-3">Experiment Results</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Performance summaries</li>
                <li>• Statistical significance analysis</li>
                <li>• Key learnings and insights</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-white mb-3">Strategic Recommendations</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Prioritized action items</li>
                <li>• Resource allocation suggestions</li>
                <li>• Risk assessment and mitigation</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-white mb-3">Implementation Roadmap</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Timeline and milestones</li>
                <li>• Success metrics and KPIs</li>
                <li>• Next experiment suggestions</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}