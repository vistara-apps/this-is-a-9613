import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings as SettingsIcon, User, Team, CreditCard, Bell, Key } from 'lucide-react';

export function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and team preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Profile Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    First Name
                  </label>
                  <Input placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Last Name
                  </label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Email Address
                </label>
                <Input type="email" placeholder="john@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Company
                </label>
                <Input placeholder="Acme Corp" />
              </div>
              
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <Team className="w-5 h-5" />
                  <span>Team Members</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-white">john@example.com</p>
                      <p className="text-sm text-gray-400">Admin • You</p>
                    </div>
                    <span className="text-xs px-2 py-1 bg-blue-900 text-blue-300 rounded">Owner</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-white">sarah@example.com</p>
                      <p className="text-sm text-gray-400">Member</p>
                    </div>
                    <Button variant="outline" size="sm">Remove</Button>
                  </div>
                </div>
                
                <div className="mt-6 p-4 border border-gray-600 rounded-lg">
                  <h4 className="font-medium text-white mb-3">Invite Team Member</h4>
                  <div className="flex space-x-2">
                    <Input placeholder="colleague@example.com" className="flex-1" />
                    <Button>Invite</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" />
                  <span>Current Plan</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-blue-900/20 border border-blue-500/20 rounded-lg">
                  <div>
                    <h3 className="font-medium text-white">Pro Plan</h3>
                    <p className="text-gray-300">$49/month • Billed monthly</p>
                    <p className="text-sm text-gray-400 mt-1">Next billing: February 15, 2024</p>
                  </div>
                  <Button variant="outline">Upgrade</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-white">Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-white">January 2024</p>
                      <p className="text-sm text-gray-400">Pro Plan</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-white">$49.00</p>
                      <Button variant="ghost" size="sm">Download</Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-white">December 2023</p>
                      <p className="text-sm text-gray-400">Pro Plan</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-white">$49.00</p>
                      <Button variant="ghost" size="sm">Download</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Notification Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">Experiment Alerts</h4>
                    <p className="text-sm text-gray-400">Get notified when experiments reach statistical significance</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">Weekly Reports</h4>
                    <p className="text-sm text-gray-400">Receive weekly growth performance summaries</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">AI Recommendations</h4>
                    <p className="text-sm text-gray-400">Get alerts for new AI-generated experiment ideas</p>
                  </div>
                  <input type="checkbox" className="rounded" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">Team Activity</h4>
                    <p className="text-sm text-gray-400">Notifications for team member actions and updates</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
              
              <Button>Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Key className="w-5 h-5" />
                <span>API Keys</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-400">
                Use these API keys to integrate GrowthPilot with your applications and workflows.
              </p>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">Production API Key</h4>
                    <Button variant="outline" size="sm">Regenerate</Button>
                  </div>
                  <code className="text-sm text-gray-300 bg-gray-900 p-2 rounded block">
                    gp_live_sk_1234567890abcdef...
                  </code>
                  <p className="text-xs text-gray-400 mt-2">Created: January 15, 2024</p>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">Test API Key</h4>
                    <Button variant="outline" size="sm">Regenerate</Button>
                  </div>
                  <code className="text-sm text-gray-300 bg-gray-900 p-2 rounded block">
                    gp_test_sk_abcdef1234567890...
                  </code>
                  <p className="text-xs text-gray-400 mt-2">Created: January 10, 2024</p>
                </div>
              </div>
              
              <Button>Create New API Key</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}