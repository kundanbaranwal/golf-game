
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const charities = [
  {
    name: 'Youth Education Fund',
    description:
      'Providing underprivileged youth with access to essential education, mentorship, and vital resources.',
    raised: '?4,200',
    image: '??',
  },
  {
    name: 'Earth Conservation Trust',
    description:
      'Funding sustainable environmental preservation and community-led clean energy initiatives worldwide.',
    raised: '?3,800',
    image: '??',
  },
  {
    name: 'Mental Health Allies',
    description:
      'Supporting mental health awareness, accessible therapy services, and community wellness programs.',
    raised: '?5,100',
    image: '??',
  },
];

const CharitySpotlight = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-emerald-500/[0.02]" />
      
      {/* Decorative gradient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Heart className="w-6 h-6 text-emerald-500" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4 text-foreground">     
            Charity <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">Spotlight</span>    
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">        
            Every subscription creates compounding impact. Choose exactly where your contribution points.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">     
          {charities.map((charity, i) => (
            <motion.div
              key={charity.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 200, damping: 20 }}
              className="relative p-6 rounded-3xl bg-secondary/20 border border-white/5 backdrop-blur-sm hover:bg-secondary/40 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
              
              <div className="text-4xl mb-6 bg-secondary/50 inline-flex p-3 rounded-2xl border border-white/5">{charity.image}</div>
              <h3 className="text-xl font-display font-bold mb-3 text-foreground group-hover:text-emerald-400 transition-colors">
                {charity.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed flex-grow min-h-[60px]">
                {charity.description}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Total Impact
                  </div>
                  <div className="text-xl font-display font-bold text-emerald-500">  
                    {charity.raised}
                  </div>
                </div>
                <Heart className="w-5 h-5 text-emerald-500/30 group-hover:text-emerald-500 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Link to="/charities">
            <Button
              variant="outline"
              size="lg"
              className="border-emerald-500/30 font-semibold rounded-full px-8 hover:bg-emerald-500/10 text-emerald-400"       
            >
              View All Partners
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CharitySpotlight;
