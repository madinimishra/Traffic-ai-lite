import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowRight, Sparkles, TrendingDown, Zap, Clock } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-purple-500/10 blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-300 border-blue-500/20 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              Next-Generation Traffic Management
            </Badge>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-blue-400">
              Revolutionize Urban Traffic
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400">
                with AI-Powered Signals
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Reduce congestion by up to 40% with our adaptive reinforcement learning algorithms 
              that optimize traffic flow in real-time, improving urban mobility and reducing emissions.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <div className="p-6 bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingDown className="w-6 h-6 text-green-400" />
                <span className="text-3xl text-white">40%</span>
              </div>
              <p className="text-slate-400 text-sm">Average Wait Time Reduction</p>
            </div>
            <div className="p-6 bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-6 h-6 text-cyan-400" />
                <span className="text-3xl text-white">25%</span>
              </div>
              <p className="text-slate-400 text-sm">Increase in Throughput</p>
            </div>
            <div className="p-6 bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="w-6 h-6 text-purple-400" />
                <span className="text-3xl text-white">Real-time</span>
              </div>
              <p className="text-slate-400 text-sm">Adaptive Signal Timing</p>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/30"
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Try Interactive Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-slate-600 hover:bg-slate-800 text-white"
              onClick={() => document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn How It Works
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
