import React from 'react';
import { BarChart3, Users, FlaskConical, Link, FileText, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'archetypes', label: 'Customer Archetypes', icon: Users },
  { id: 'experiments', label: 'Experiments', icon: FlaskConical },
  { id: 'connectors', label: 'Connectors', icon: Link },
  { id: 'playbooks', label: 'Playbooks', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="w-64 bg-gray-900 border-r border-gray-700 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">GrowthPilot</h1>
        <p className="text-sm text-gray-400">AI Growth Operating System</p>
      </div>
      
      <ul className="space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors",
                  activeTab === item.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}