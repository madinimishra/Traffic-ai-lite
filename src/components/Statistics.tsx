import React from 'react';
import { Card } from './ui/card';
import { TrendingUp, Clock, Users, Activity, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

interface StatisticsProps {
  stats: {
    totalVehicles: number;
    completedVehicles: number;
    avgWaitTime: number;
    avgQueueLength: number;
    throughput: number;
  };
}

export function Statistics({ stats }: StatisticsProps) {
  return (
    <Card className="p-6 space-y-4 bg-slate-900/50 backdrop-blur-xl border-slate-700/50 shadow-2xl">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg">
          <BarChart3 className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Performance Metrics</h3>
      </div>
      
      <div className="space-y-3">
        {/* Average Wait Time */}
        <motion.div 
          whileHover={{ scale: 1.02, x: 4 }}
          className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 hover:border-blue-500/40 transition-all"
        >
          <div className="p-2 bg-blue-500 rounded-lg shadow-lg shadow-blue-500/30">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-blue-300">Avg Wait Time</p>
            <p className="text-white">
              {stats.avgWaitTime.toFixed(1)}s
            </p>
          </div>
        </motion.div>

        {/* Queue Length */}
        <motion.div 
          whileHover={{ scale: 1.02, x: 4 }}
          className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 hover:border-purple-500/40 transition-all"
        >
          <div className="p-2 bg-purple-500 rounded-lg shadow-lg shadow-purple-500/30">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-purple-300">Avg Queue Length</p>
            <p className="text-white">
              {stats.avgQueueLength.toFixed(1)} vehicles
            </p>
          </div>
        </motion.div>

        {/* Throughput */}
        <motion.div 
          whileHover={{ scale: 1.02, x: 4 }}
          className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/20 hover:border-green-500/40 transition-all"
        >
          <div className="p-2 bg-green-500 rounded-lg shadow-lg shadow-green-500/30">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-green-300">Throughput</p>
            <p className="text-white">
              {stats.throughput.toFixed(1)} /min
            </p>
          </div>
        </motion.div>

        {/* Total Vehicles */}
        <motion.div 
          whileHover={{ scale: 1.02, x: 4 }}
          className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 hover:border-orange-500/40 transition-all"
        >
          <div className="p-2 bg-orange-500 rounded-lg shadow-lg shadow-orange-500/30">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-orange-300">Total Vehicles</p>
            <p className="text-white">
              {stats.completedVehicles} / {stats.totalVehicles}
            </p>
            <div className="mt-2 bg-slate-700/50 rounded-full h-2 overflow-hidden">
              <motion.div 
                className="bg-gradient-to-r from-orange-500 to-amber-500 h-full"
                initial={{ width: 0 }}
                animate={{ 
                  width: `${stats.totalVehicles > 0 ? (stats.completedVehicles / stats.totalVehicles) * 100 : 0}%` 
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Summary */}
      <div className="pt-4 border-t border-slate-700/50">
        <p className="text-xs text-slate-400 leading-relaxed">
          The system is actively monitoring <span className="text-cyan-400">{stats.totalVehicles - stats.completedVehicles}</span> vehicles 
          and has successfully processed <span className="text-green-400">{stats.completedVehicles}</span> vehicles.
        </p>
      </div>
    </Card>
  );
}
