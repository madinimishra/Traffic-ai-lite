import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { TrendingDown, Leaf, DollarSign, Users, Clock, BarChart } from 'lucide-react';

export function BenefitsSection() {
  const benefits = [
    {
      icon: TrendingDown,
      title: 'Reduce Congestion',
      description: 'Decrease traffic congestion by optimizing signal timing based on real-time traffic conditions.',
      stat: '40%',
      statLabel: 'Less Wait Time',
      color: 'blue',
    },
    {
      icon: Leaf,
      title: 'Lower Emissions',
      description: 'Reduce vehicle emissions and fuel consumption by minimizing idle time at intersections.',
      stat: '30%',
      statLabel: 'CO₂ Reduction',
      color: 'green',
    },
    {
      icon: DollarSign,
      title: 'Cost Savings',
      description: 'Save on infrastructure costs with software-based optimization versus physical road expansion.',
      stat: '$2M+',
      statLabel: 'Annual Savings',
      color: 'yellow',
    },
    {
      icon: Users,
      title: 'Improve Mobility',
      description: 'Enhance urban mobility and quality of life for commuters and residents.',
      stat: '25%',
      statLabel: 'Higher Throughput',
      color: 'purple',
    },
    {
      icon: Clock,
      title: 'Save Time',
      description: 'Reduce average commute times across the city by improving traffic flow efficiency.',
      stat: '15min',
      statLabel: 'Time Saved Daily',
      color: 'orange',
    },
    {
      icon: BarChart,
      title: 'Data-Driven Insights',
      description: 'Gain valuable insights into traffic patterns to inform urban planning decisions.',
      stat: '24/7',
      statLabel: 'Monitoring',
      color: 'cyan',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        gradient: 'from-blue-500 to-cyan-500',
        bg: 'from-blue-500/10 to-cyan-500/5',
        border: 'border-blue-500/30',
        text: 'text-blue-400',
      },
      green: {
        gradient: 'from-green-500 to-emerald-500',
        bg: 'from-green-500/10 to-emerald-500/5',
        border: 'border-green-500/30',
        text: 'text-green-400',
      },
      yellow: {
        gradient: 'from-yellow-500 to-orange-500',
        bg: 'from-yellow-500/10 to-orange-500/5',
        border: 'border-yellow-500/30',
        text: 'text-yellow-400',
      },
      purple: {
        gradient: 'from-purple-500 to-pink-500',
        bg: 'from-purple-500/10 to-pink-500/5',
        border: 'border-purple-500/30',
        text: 'text-purple-400',
      },
      orange: {
        gradient: 'from-orange-500 to-red-500',
        bg: 'from-orange-500/10 to-red-500/5',
        border: 'border-orange-500/30',
        text: 'text-orange-400',
      },
      cyan: {
        gradient: 'from-cyan-500 to-blue-500',
        bg: 'from-cyan-500/10 to-blue-500/5',
        border: 'border-cyan-500/30',
        text: 'text-cyan-400',
      },
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="benefits" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-4">
            Transforming Cities, One Intersection at a Time
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Measurable impact on urban traffic management and sustainability
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const colors = getColorClasses(benefit.color);
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`p-6 bg-gradient-to-br ${colors.bg} backdrop-blur-xl border ${colors.border} hover:scale-105 transition-all h-full`}>
                  <div className={`p-3 bg-gradient-to-br ${colors.gradient} rounded-xl w-fit mb-4 shadow-lg`}>
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl text-white mb-2">{benefit.title}</h3>
                  <p className="text-slate-400 mb-4">{benefit.description}</p>
                  <div className="pt-4 border-t border-slate-700/50">
                    <div className={`text-2xl ${colors.text}`}>{benefit.stat}</div>
                    <div className="text-sm text-slate-500">{benefit.statLabel}</div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
