import { motion } from 'framer-motion';
import { CheckCircle2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Monthly Member',
    price: '?1',
    period: '/month',
    description: 'Perfect for getting started and trying out the platform.',
    features: [
      'Submit up to 5 Stableford scores',
      'Automatic monthly prize draw entry',
      'Choose your preferred charity',
      'Basic performance metrics',
    ],
    featured: false,
    btnClass: 'bg-secondary hover:bg-secondary/80 text-foreground border border-white/10',
  },
  {
    name: 'Annual Premium',
    price: '?11',
    period: '/year',
    badge: 'Most Popular - Save ~10%',
    description: 'Commit to your impact and maximize your winning potential.',
    features: [
      'Everything in Monthly',
      '2 bonus entries into annual grand draws',
      'Priority verification for payouts',
      'Advanced yearly performance analytics',
    ],
    featured: true,
    btnClass: 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.7)]',
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center mb-4 p-3 rounded-full bg-emerald-500/10 text-emerald-500"
          >
            <Zap className="w-6 h-6" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4 text-foreground">     
            Subscribe to <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">Impact</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">        
            One simple subscription gets you into every monthly draw. A guaranteed portion goes directly to charity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 200, damping: 20 }}
              className={`relative flex flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-2 ${
                plan.featured
                  ? 'bg-secondary/30 ring-1 ring-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : 'bg-secondary/10 border border-white/5'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-emerald-500 text-xs font-bold text-white shadow-lg whitespace-nowrap">      
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground min-h-[40px]">
                  {plan.description}
                </p>
              </div>

              <div className="flex items-baseline gap-1 mb-8 pb-8 border-b border-white/10">
                <span className="text-5xl font-display font-black text-foreground">
                  {plan.price}
                </span>
                <span className="text-muted-foreground font-medium">{plan.period}</span>    
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-[15px] text-muted-foreground"
                  >
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.featured ? 'text-emerald-500' : 'text-foreground/40'}`} />
                    <span className="leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              <Link to="/signup" className="mt-auto">
                <Button
                  size="lg"
                  className={`w-full py-6 font-bold text-lg rounded-2xl transition-all duration-300 ${plan.btnClass}`}
                >
                  {plan.featured ? 'Start Yearly Plan' : 'Start Monthly Plan'}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
