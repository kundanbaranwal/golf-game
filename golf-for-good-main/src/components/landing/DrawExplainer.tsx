
import { motion } from 'framer-motion';
import { Zap, Trophy } from 'lucide-react';

const tiers = [
  { match: '5-Number Match', share: '40%', rollover: true, label: 'Jackpot' },  
  { match: '4-Number Match', share: '35%', rollover: false, label: '' },        
  { match: '3-Number Match', share: '25%', rollover: false, label: '' },        
];

const DrawExplainer = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-secondary/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-amber-500/5 via-background to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4 text-foreground">     
            The <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-amber-600">Draw</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">        
            Your 5 performance metrics are your draw numbers. Match them to win.        
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Sample draw numbers */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center gap-3 md:gap-5 mb-14"
          >
            {[32, 18, 41, 27, 35].map((num, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 20, rotate: -10 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                className="w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(251,191,36,0.5)] border border-amber-300/30"
              >
                <span className="text-2xl md:text-3xl font-display font-bold text-white drop-shadow-md">
                  {num}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Prize tiers */}
          <div className="space-y-4">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.match}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                className="relative overflow-hidden rounded-2xl bg-secondary/30 border border-white/5 p-5 flex items-center justify-between hover:bg-secondary/40 transition-colors backdrop-blur-sm"    
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 to-amber-600" />
                <div className="flex items-center gap-4 pl-2">
                  <div className="p-2 rounded-full bg-amber-500/10">
                    {tier.label ? <Trophy className="w-5 h-5 text-amber-500" /> : <Zap className="w-5 h-5 text-amber-500/70" />}
                  </div>
                  <div>
                    <div className="font-display font-semibold text-foreground text-lg">
                      {tier.match}
                    </div>
                    {tier.label && (
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-500">{tier.label}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xl font-display font-bold text-foreground">
                    {tier.share}
                  </span>
                  {tier.rollover && (
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-500 border border-amber-500/20">
                      Rolls Over
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DrawExplainer;
