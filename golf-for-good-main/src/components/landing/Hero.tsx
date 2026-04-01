import { motion } from 'framer-motion';
import { ArrowRight, Heart, Activity, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-16">
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-emerald-500/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-amber-500/10 rounded-full blur-[100px]"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-secondary/50 border border-white/10 backdrop-blur-md mb-12 shadow-sm"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium tracking-wide">
              Play. Match. Impact.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight leading-[1.1] mb-12 text-foreground"
          >
            Turn Your Scores Into <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-yellow-600">Prizes</span> 
            <span className="text-foreground"> & </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">Purpose.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12 text-left"
          >
            <div className="p-6 rounded-2xl bg-secondary/30 backdrop-blur-sm border border-white/5 shadow-sm hover:bg-secondary/50 transition-colors">
              <Activity className="w-8 h-8 text-emerald-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">1. Play & Track</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Enter your recent Stableford scores. No clubs or courses matter—just your personal metrics.</p>
            </div>
            <div className="p-6 rounded-2xl bg-secondary/30 backdrop-blur-sm border border-white/5 shadow-sm hover:bg-secondary/50 transition-colors">
              <Target className="w-8 h-8 text-amber-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">2. Match & Win</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Your scores act as your ticket. Match them in our monthly draw to win from the collective prize pool.</p>
            </div>
            <div className="p-6 rounded-2xl bg-secondary/30 backdrop-blur-sm border border-white/5 shadow-sm hover:bg-secondary/50 transition-colors">
              <Heart className="w-8 h-8 text-rose-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">3. Make an Impact</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">A guaranteed portion of every subscription goes directly to charities chosen by you.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col items-center justify-center gap-4"
          >
            <Link to="/signup" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto relative group overflow-hidden bg-foreground text-background hover:bg-foreground/90 font-bold text-lg px-10 py-7 rounded-2xl shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.5)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  Subscribe Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">Cancel anytime. Secure and transparent metrics.</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
