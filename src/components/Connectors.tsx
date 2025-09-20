import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useGrowthPilot } from '@/hooks/useGrowthPilot';
import { Link, CheckCircle, AlertCircle, Plus, BarChart3, Database, Users as UsersIcon } from 'lucide-react';

const connectorTypes = [
  {
    type: 'GA4',
    name: 'Google Analytics 4',
    description: 'Connect your GA4 property to analyze user behavior and conversion data',
    icon: BarChart3,
    color: 'text-blue-500',
    fields: ['propertyId', 'privateKey']
  },
  {
    type: 'HubSpot',
    name: 'HubSpot CRM',
    description: 'Sync customer data and marketing metrics from HubSpot',
    icon: UsersIcon,
    color: 'text-orange-500',
    fields: ['apiKey', 'portalId']
  },
  {
    type: 'Segment',
    name: 'Segment CDP',
    description: 'Access unified customer data from your Segment workspace',
    icon: Database,
    color: 'text-green-500',
    fields: ['workspaceId', 'accessToken']
  }
];

export function Connectors() {
  const { connectors, isLoading, connectGA4 } = useGrowthPilot();
  const [showConnectForm, setShowConnectForm] = useState<string | null>(null);
  const [credentials, setCredentials] = useState<Record<string, string>>({});

  const handleConnect = async (type: string) => {
    if (type === 'GA4') {
      await connectGA4(credentials);
    }
    setShowConnectForm(null);
    setCredentials({});
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const isConnected = (type: string) => {
    return connectors.some(c => c.type === type && c.status === 'connected');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Data Connectors</h1>
        <p className="text-gray-400">Connect your data sources to power AI insights</p>
      </div>

      {/* Connected Connectors */}
      {connectors.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Connected Sources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {connectors.map((connector) => {
              const connectorConfig = connectorTypes.find(ct => ct.type === connector.type);
              const Icon = connectorConfig?.icon || Link;
              
              return (
                <Card key={connector.connectorId}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-6 h-6 ${connectorConfig?.color || 'text-gray-500'}`} />
                        <div>
                          <h3 className="font-medium text-white">{connectorConfig?.name}</h3>
                          <p className="text-xs text-gray-400">{connector.type}</p>
                        </div>
                      </div>
                      {getStatusIcon(connector.status)}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        connector.status === 'connected' 
                          ? 'bg-green-900 text-green-300' 
                          : 'bg-red-900 text-red-300'
                      }`}>
                        {connector.status === 'connected' ? 'Connected' : 'Error'}
                      </span>
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Available Connectors */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Available Connectors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {connectorTypes.map((connectorType) => {
            const Icon = connectorType.icon;
            const connected = isConnected(connectorType.type);
            
            return (
              <Card key={connectorType.type} className={connected ? 'opacity-50' : ''}>
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-3">
                    <Icon className={`w-6 h-6 ${connectorType.color}`} />
                    <span>{connectorType.name}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm">{connectorType.description}</p>
                  
                  {showConnectForm === connectorType.type ? (
                    <div className="space-y-3">
                      {connectorType.fields.map((field) => (
                        <div key={field}>
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            {field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')}
                          </label>
                          <Input
                            type={field.includes('key') || field.includes('token') ? 'password' : 'text'}
                            placeholder={`Enter your ${field}`}
                            value={credentials[field] || ''}
                            onChange={(e) => setCredentials(prev => ({
                              ...prev,
                              [field]: e.target.value
                            }))}
                          />
                        </div>
                      ))}
                      <div className="flex space-x-2">
                        <Button 
                          onClick={() => handleConnect(connectorType.type)}
                          disabled={isLoading || !connectorType.fields.every(field => credentials[field])}
                          className="flex-1"
                        >
                          {isLoading ? 'Connecting...' : 'Connect'}
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setShowConnectForm(null)}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button 
                      onClick={() => setShowConnectForm(connectorType.type)}
                      disabled={connected}
                      className="w-full"
                      variant={connected ? "outline" : "primary"}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      {connected ? 'Already Connected' : 'Connect'}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Integration Benefits */}
      <Card>
        <CardHeader>
          <CardTitle className="text-white">Why Connect Your Data?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-medium text-white mb-2">Deeper Insights</h3>
              <p className="text-sm text-gray-400">
                AI analyzes your real data to identify patterns and opportunities
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                <UsersIcon className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="font-medium text-white mb-2">Better Segmentation</h3>
              <p className="text-sm text-gray-400">
                Create accurate customer archetypes based on actual behavior
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Link className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-medium text-white mb-2">Automated Tracking</h3>
              <p className="text-sm text-gray-400">
                Experiments sync automatically with your existing analytics
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}