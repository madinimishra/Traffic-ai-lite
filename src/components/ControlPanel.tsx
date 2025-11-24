import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Play, Pause, RotateCcw, Gauge, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface ControlPanelProps {
  isRunning: boolean;
  setIsRunning: (running: boolean) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  mode: 'fixed' | 'adaptive';
  setMode: (mode: 'fixed' | 'adaptive') => void;
  spawnRate: number;
  setSpawnRate: (rate: number) => void;
}

export function ControlPanel({
  isRunning,
  setIsRunning,
  speed,
  setSpeed,
  mode,
  setMode,
  spawnRate,
  setSpawnRate,
}: ControlPanelProps) {
  const handleReset = () => {
    window.location.reload();
  };

  return (
    <Card className="p-6 space-y-6 bg-slate-900/50 backdrop-blur-xl border-slate-700/50 shadow-2xl">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
            <Gauge className="w-4 h-4 text-white" />
          </div>
          <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Control Panel</h3>
        </div>
        
        {/* Play/Pause Controls */}
        <div className="flex gap-2 mb-6">
          <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={() => setIsRunning(!isRunning)}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-500/20"
              variant={isRunning ? 'secondary' : 'default'}
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start
                </>
              )}
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button onClick={handleReset} variant="outline" className="border-slate-700 hover:bg-slate-800">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>

        {/* Control Mode */}
        <div className="space-y-3">
          <Label className="text-slate-300">Control Mode</Label>
          <RadioGroup value={mode} onValueChange={(v) => setMode(v as 'fixed' | 'adaptive')}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <div className="flex items-center space-x-2 p-3 rounded-lg border border-slate-700 bg-slate-800/30 hover:bg-slate-800/50 hover:border-slate-600 transition-all">
                <RadioGroupItem value="fixed" id="fixed" />
                <Label htmlFor="fixed" className="flex-1 cursor-pointer">
                  <div>
                    <p className="text-slate-200">Fixed Timing</p>
                    <p className="text-sm text-slate-400">Traditional traffic lights</p>
                  </div>
                </Label>
              </div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <div className="flex items-center space-x-2 p-3 rounded-lg border border-blue-500/30 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20 hover:border-blue-500/50 transition-all">
                <RadioGroupItem value="adaptive" id="adaptive" />
                <Label htmlFor="adaptive" className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300">Adaptive RL</p>
                      <p className="text-sm text-slate-400">AI-optimized signals</p>
                    </div>
                    <Zap className="w-4 h-4 text-cyan-400" />
                  </div>
                </Label>
              </div>
            </motion.div>
          </RadioGroup>
        </div>
      </div>

      {/* Simulation Speed */}
      <div className="space-y-3 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
        <div className="flex justify-between">
          <Label className="text-slate-300">Simulation Speed</Label>
          <span className="text-sm px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">{speed}x</span>
        </div>
        <Slider
          value={[speed]}
          onValueChange={([v]) => setSpeed(v)}
          min={0.5}
          max={3}
          step={0.5}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>0.5x</span>
          <span>3x</span>
        </div>
      </div>

      {/* Traffic Density */}
      <div className="space-y-3 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
        <div className="flex justify-between">
          <Label className="text-slate-300">Traffic Density</Label>
          <span className={`text-sm px-2 py-0.5 rounded border ${
            spawnRate < 0.2 
              ? 'bg-green-500/20 text-green-300 border-green-500/30' 
              : spawnRate < 0.4 
              ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' 
              : 'bg-red-500/20 text-red-300 border-red-500/30'
          }`}>
            {spawnRate < 0.2 ? 'Low' : spawnRate < 0.4 ? 'Medium' : 'High'}
          </span>
        </div>
        <Slider
          value={[spawnRate]}
          onValueChange={([v]) => setSpawnRate(v)}
          min={0.1}
          max={0.6}
          step={0.1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>Low</span>
          <span>High</span>
        </div>
      </div>
    </Card>
  );
}
