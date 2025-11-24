import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface TrafficLightIndicatorProps {
  direction: string;
  state: 'red' | 'yellow' | 'green';
  timer: number;
  queue: number;
}

export function TrafficLightIndicator({ direction, state, timer, queue }: TrafficLightIndicatorProps) {
  return (
    <Card className="p-3 bg-slate-900/95 backdrop-blur-lg border-slate-700/70 shadow-xl">
      <div className="flex items-center gap-3">
        <div className="flex flex-col gap-1.5 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
          <motion.div 
            animate={{
              scale: state === 'red' ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 0.6,
              repeat: state === 'red' ? Infinity : 0,
              repeatDelay: 0.4,
            }}
            className={`w-3 h-3 rounded-full transition-all ${
              state === 'red' 
                ? 'bg-red-500 shadow-lg shadow-red-500/70 ring-2 ring-red-400/30' 
                : 'bg-red-950/50'
            }`}
          />
          <motion.div 
            animate={{
              scale: state === 'yellow' ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 0.4,
              repeat: state === 'yellow' ? Infinity : 0,
            }}
            className={`w-3 h-3 rounded-full transition-all ${
              state === 'yellow' 
                ? 'bg-yellow-400 shadow-lg shadow-yellow-400/70 ring-2 ring-yellow-300/30' 
                : 'bg-yellow-950/50'
            }`}
          />
          <motion.div 
            animate={{
              opacity: state === 'green' ? [1, 0.7, 1] : 1,
            }}
            transition={{
              duration: 0.8,
              repeat: state === 'green' ? Infinity : 0,
            }}
            className={`w-3 h-3 rounded-full transition-all ${
              state === 'green' 
                ? 'bg-green-500 shadow-lg shadow-green-500/70 ring-2 ring-green-400/30' 
                : 'bg-green-950/50'
            }`}
          />
        </div>
        <div className="space-y-1.5">
          <p className="text-slate-100 text-sm">{direction}</p>
          <div className="flex gap-2">
            <Badge 
              variant="secondary" 
              className={`text-xs ${
                state === 'red' 
                  ? 'bg-red-500/20 text-red-300 border-red-500/30' 
                  : state === 'yellow'
                  ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
                  : 'bg-green-500/20 text-green-300 border-green-500/30'
              }`}
            >
              {timer}s
            </Badge>
            <Badge variant="outline" className="text-xs border-slate-600 text-slate-300 bg-slate-800/30">
              {queue} 🚗
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}
