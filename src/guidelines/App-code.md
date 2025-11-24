# App.tsx Code

Copy this entire code into `src/App.tsx`:

```tsx
import React, { useState, useEffect, useRef } from 'react';
import { TrafficIntersection } from './components/TrafficIntersection';
import { ControlPanel } from './components/ControlPanel';
import { Statistics } from './components/Statistics';
import { Card } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';

export default function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [mode, setMode] = useState<'fixed' | 'adaptive'>('adaptive');
  const [spawnRate, setSpawnRate] = useState(0.3);
  const [stats, setStats] = useState({
    totalVehicles: 0,
    completedVehicles: 0,
    avgWaitTime: 0,
    avgQueueLength: 0,
    throughput: 0,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-slate-900">
            Smart Traffic Signal Control System
          </h1>
          <p className="text-slate-600">
            AI-powered traffic light optimization using adaptive reinforcement learning
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Intersection Visualization */}
          <Card className="lg:col-span-2 p-6">
            <TrafficIntersection
              isRunning={isRunning}
              speed={speed}
              mode={mode}
              spawnRate={spawnRate}
              onStatsUpdate={setStats}
            />
          </Card>

          {/* Control Panel */}
          <div className="space-y-6">
            <ControlPanel
              isRunning={isRunning}
              setIsRunning={setIsRunning}
              speed={speed}
              setSpeed={setSpeed}
              mode={mode}
              setMode={setMode}
              spawnRate={spawnRate}
              setSpawnRate={setSpawnRate}
            />
            <Statistics stats={stats} />
          </div>
        </div>

        {/* Information Tabs */}
        <Card className="p-6">
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="algorithm">Algorithm</TabsTrigger>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
            </TabsList>
            <TabsContent value="about" className="space-y-3 pt-4">
              <h3 className="text-slate-900">Smart Traffic Control</h3>
              <p className="text-slate-600">
                This simulation demonstrates an adaptive traffic signal control system that uses
                reinforcement learning principles to optimize traffic flow at a four-way intersection.
                The system monitors queue lengths and waiting times to dynamically adjust signal timing.
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-1">
                <li>Real-time traffic density monitoring</li>
                <li>Adaptive signal timing based on queue length</li>
                <li>Multi-directional flow optimization</li>
                <li>Performance metrics tracking</li>
              </ul>
            </TabsContent>
            <TabsContent value="algorithm" className="space-y-3 pt-4">
              <h3 className="text-slate-900">Control Algorithm</h3>
              <p className="text-slate-600">
                <span className="font-medium">Fixed Mode:</span> Traditional traffic lights with predetermined
                timing cycles (30 seconds green, 3 seconds yellow, 30 seconds red).
              </p>
              <p className="text-slate-600">
                <span className="font-medium">Adaptive Mode:</span> Uses a Q-learning inspired approach that:
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-1 ml-4">
                <li>Monitors queue length in each direction</li>
                <li>Calculates urgency scores based on waiting vehicles</li>
                <li>Extends green time for heavily congested lanes</li>
                <li>Prioritizes directions with longer wait times</li>
                <li>Maintains minimum green time for safety</li>
              </ul>
            </TabsContent>
            <TabsContent value="metrics" className="space-y-3 pt-4">
              <h3 className="text-slate-900">Performance Metrics</h3>
              <div className="grid grid-cols-2 gap-4 text-slate-600">
                <div>
                  <p className="font-medium">Average Wait Time</p>
                  <p className="text-sm">Time vehicles spend waiting at red lights</p>
                </div>
                <div>
                  <p className="font-medium">Queue Length</p>
                  <p className="text-sm">Average number of waiting vehicles per direction</p>
                </div>
                <div>
                  <p className="font-medium">Throughput</p>
                  <p className="text-sm">Vehicles successfully crossing per minute</p>
                </div>
                <div>
                  <p className="font-medium">Total Vehicles</p>
                  <p className="text-sm">All vehicles spawned in the simulation</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
```
