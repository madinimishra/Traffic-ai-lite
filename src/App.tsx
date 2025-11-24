import React, { useState } from 'react';
import { TrafficIntersection } from './components/TrafficIntersection';
import { ControlPanel } from './components/ControlPanel';
import { Statistics } from './components/Statistics';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { TechnologySection } from './components/TechnologySection';
import { BenefitsSection } from './components/BenefitsSection';
import { CTASection } from './components/CTASection';
import { Card } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Badge } from './components/ui/badge';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Technology Section */}
      <TechnologySection />

      {/* Interactive Demo Section */}
      <section id="demo" className="py-20 md:py-32 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="bg-cyan-500/10 text-cyan-300 border-cyan-500/20 mb-4">
              <Play className="w-3 h-3 mr-2" />
              Interactive Demonstration
            </Badge>
            <h2 className="text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-4">
              See TrafficIQ in Action
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Experience our AI-powered traffic control system with this live simulation. 
              Compare fixed timing vs adaptive reinforcement learning algorithms.
            </p>
          </motion.div>

          {/* Demo Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Intersection Visualization */}
            <Card className="lg:col-span-2 p-6 bg-slate-900/50 backdrop-blur-xl border-slate-700/50 shadow-2xl">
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
          </motion.div>

          {/* Information Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12"
          >
            <Card className="p-6 bg-slate-900/50 backdrop-blur-xl border-slate-700/50 shadow-2xl">
              <Tabs defaultValue="about" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="algorithm">Algorithm</TabsTrigger>
                  <TabsTrigger value="metrics">Metrics</TabsTrigger>
                </TabsList>
                <TabsContent value="about" className="space-y-3 pt-4">
                  <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Smart Traffic Control</h3>
                  <p className="text-slate-300">
                    This simulation demonstrates an adaptive traffic signal control system that uses
                    reinforcement learning principles to optimize traffic flow at a four-way intersection.
                    The system monitors queue lengths and waiting times to dynamically adjust signal timing.
                  </p>
                  <ul className="list-disc list-inside text-slate-300 space-y-2">
                    <li>Real-time traffic density monitoring</li>
                    <li>Adaptive signal timing based on queue length</li>
                    <li>Multi-directional flow optimization</li>
                    <li>Performance metrics tracking</li>
                  </ul>
                </TabsContent>
                <TabsContent value="algorithm" className="space-y-3 pt-4">
                  <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Control Algorithm</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                      <p className="text-blue-400 mb-2">Fixed Mode</p>
                      <p className="text-slate-300 text-sm">
                        Traditional traffic lights with predetermined timing cycles (30 seconds green, 3 seconds yellow, 30 seconds red).
                      </p>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg border border-blue-500/20">
                      <p className="text-cyan-400 mb-2">Adaptive Mode (RL-Inspired)</p>
                      <ul className="list-disc list-inside text-slate-300 text-sm space-y-1.5 ml-2">
                        <li>Monitors queue length in each direction</li>
                        <li>Calculates urgency scores based on waiting vehicles</li>
                        <li>Extends green time for heavily congested lanes</li>
                        <li>Prioritizes directions with longer wait times</li>
                        <li>Maintains minimum green time for safety</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="metrics" className="space-y-3 pt-4">
                  <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Performance Metrics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                      <p className="text-blue-400 mb-1">Average Wait Time</p>
                      <p className="text-sm text-slate-400">Time vehicles spend waiting at red lights</p>
                    </div>
                    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                      <p className="text-purple-400 mb-1">Queue Length</p>
                      <p className="text-sm text-slate-400">Average number of waiting vehicles per direction</p>
                    </div>
                    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                      <p className="text-green-400 mb-1">Throughput</p>
                      <p className="text-sm text-slate-400">Vehicles successfully crossing per minute</p>
                    </div>
                    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                      <p className="text-orange-400 mb-1">Total Vehicles</p>
                      <p className="text-sm text-slate-400">All vehicles spawned in the simulation</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <BenefitsSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                  <div className="w-6 h-6 text-white">🚦</div>
                </div>
                <span className="text-xl text-white">TrafficIQ</span>
              </div>
              <p className="text-slate-400 mb-4">
                Transforming urban traffic management with AI-powered adaptive signal control systems.
              </p>
              <p className="text-slate-500 text-sm">
                © 2025 TrafficIQ. All rights reserved.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#features" className="hover:text-cyan-400 transition-colors">Features</a></li>
                <li><a href="#technology" className="hover:text-cyan-400 transition-colors">Technology</a></li>
                <li><a href="#demo" className="hover:text-cyan-400 transition-colors">Demo</a></li>
                <li><a href="#benefits" className="hover:text-cyan-400 transition-colors">Benefits</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="mailto:contact@trafficiq.com" className="hover:text-cyan-400 transition-colors">
                    contact@trafficiq.com
                  </a>
                </li>
                <li>
                  <a href="tel:+1234567890" className="hover:text-cyan-400 transition-colors">
                    +1 (234) 567-890
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700/50 pt-8 text-center">
            <p className="text-slate-500 text-sm">
              A portfolio project demonstrating AI and reinforcement learning concepts in traffic optimization
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
