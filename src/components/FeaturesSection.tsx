import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Brain, Activity, BarChart3, Shield, Zap, Network } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Intelligence',
      description: 'Advanced reinforcement learning algorithms that continuously learn and adapt to traffic patterns.',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
      borderColor: 'border-blue-500/20',
    },
    {
      icon: Activity,
      title: 'Real-time Optimization',
      description: 'Monitor and adjust traffic signals dynamically based on current queue lengths and wait times.',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      borderColor: 'border-purple-500/20',
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Comprehensive metrics tracking including throughput, wait times, and queue analysis.',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10',
      borderColor: 'border-green-500/20',
    },
    {
      icon: Network,
      title: 'Multi-Intersection Support',
      description: 'Scale from single intersections to entire city networks with coordinated signal timing.',
      gradient: 'from-orange-500 to-amber-500',
      bgGradient: 'from-orange-500/10 to-amber-500/10',
      borderColor: 'border-orange-500/20',
    },
    {
      icon: Zap,
      title: 'Adaptive Learning',
      description: 'Continuously improves performance by learning from historical traffic data and patterns.',
      gradient: 'from-cyan-500 to-blue-500',
      bgGradient: 'from-cyan-500/10 to-blue-500/10',
      borderColor: 'border-cyan-500/20',
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Maintains minimum green times and safe transition periods while optimizing traffic flow.',
      gradient: 'from-red-500 to-rose-500',
      bgGradient: 'from-red-500/10 to-rose-500/10',
      borderColor: 'border-red-500/20',
    },
  ];

  return (
    <section id="features" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
            Powerful Features for Smart Cities
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Built with cutting-edge AI technology to transform urban traffic management
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className={`p-6 bg-gradient-to-br ${feature.bgGradient} backdrop-blur-xl border ${feature.borderColor} hover:border-opacity-50 transition-all hover:scale-105 h-full`}>
                <div className={`p-3 bg-gradient-to-br ${feature.gradient} rounded-xl w-fit mb-4 shadow-lg`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
