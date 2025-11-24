import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Mail, MessageSquare, ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-purple-600 opacity-90" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJWMzZoLTJ6bTAtNGgydjJoLTJ2LTJ6bS0yIDJ2LTJoLTJ2Mmgyem0wIDBoMnYyaC0ydi0yem0wIDR2LTJoMnYyaC0yem0tMi0ydjJoLTJ2LTJoMnptMCAwaDJ2LTJoLTJ2MnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
          
          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-5xl text-white">
                Ready to Transform Your City's Traffic?
              </h2>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
                Join forward-thinking cities leveraging AI to reduce congestion, lower emissions, 
                and improve urban mobility.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button 
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl"
                  onClick={() => window.location.href = 'mailto:contact@trafficiq.com'}
                >
                  <Mail className="mr-2 w-5 h-5" />
                  Contact Sales
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                  onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Schedule Demo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>

              {/* Contact info */}
              <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-blue-100">
                <a href="mailto:contact@trafficiq.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                  contact@trafficiq.com
                </a>
                <span className="hidden sm:block">•</span>
                <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-white transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
