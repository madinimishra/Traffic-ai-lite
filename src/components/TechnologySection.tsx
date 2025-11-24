import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export function TechnologySection() {
  const steps = [
    {
      number: '01',
      title: 'Real-time Data Collection',
      description: 'Sensors and cameras continuously monitor vehicle queues, wait times, and traffic density at each intersection approach.',
    },
    {
      number: '02',
      title: 'AI Analysis & Decision Making',
      description: 'Reinforcement learning algorithms analyze traffic patterns and calculate optimal signal timing based on current conditions.',
    },
    {
      number: '03',
      title: 'Dynamic Signal Adjustment',
      description: 'Traffic signals adapt in real-time, extending green lights for congested directions and minimizing overall wait times.',
    },
    {
      number: '04',
      title: 'Continuous Learning',
      description: 'The system learns from outcomes, continuously improving its decision-making to handle various traffic scenarios.',
    },
  ];

  const benefits = [
    'Reduces average wait times by up to 40%',
    'Increases intersection throughput by 25%',
    'Lowers vehicle emissions through reduced idling',
    'Adapts to rush hours, events, and incidents',
    'Scales from single intersections to city-wide networks',
    'Provides comprehensive analytics and reporting',
  ];

  return (
    <section id="technology" className="py-20 md:py-32 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="bg-purple-500/10 text-purple-300 border-purple-500/20 mb-4">
            How It Works
          </Badge>
          <h2 className="text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
            The Technology Behind TrafficIQ
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Advanced reinforcement learning meets real-world traffic management
          </p>
        </motion.div>

        {/* How it works steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-slate-900/50 backdrop-blur-xl border-slate-700/50 hover:border-purple-500/30 transition-all h-full">
                <div className="flex items-start gap-4">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-400">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400">{step.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 backdrop-blur-xl border-purple-500/20">
            <h3 className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
              Key Benefits
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
