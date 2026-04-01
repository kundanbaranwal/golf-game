import { motion } from 'framer-motion';
import { CreditCard, Activity, Target, HeartHandshake } from 'lucide-react';

const steps = [
  {
    icon: CreditCard,
    title: 'Subscribe',
    description: 'Join the platform securely. A portion of your membership goes directly to charity.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  },
  {
    icon: Activity,
    title: 'Input Metrics',
    description: 'Log your last 5 Stableford scores. The system dynamically updates your personal numbers.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10'
  },
  {
    icon: Target,
    title: 'Monthly Draw',
    description: 'Your scores are automatically entered into the draw. Match 3, 4, or 5 to win prizes.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10'
  },
  {
    icon: HeartHandshake,
    title: 'Give Back',
    description: 'Track the positive impact your subscription is making across various charities.',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10'
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/40 via-background to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6 text-foreground">     
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">        
            Four simple steps to turn your everyday scores into a winning opportunity and continuous charitable impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 200, damping: 20 }}
              className="relative p-8 rounded-3xl bg-secondary/20 border border-white/5 backdrop-blur-sm hover:bg-secondary/40 hover:-translate-y-2 transition-all duration-300 group"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[52px] -right-4 w-8 border-t-2 border-dashed border-white/10" />
              )}
              
              <div className={`w-14 h-14 rounded-2xl ${step.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                <step.icon className={`w-7 h-7 ${step.color}`} />
              </div>
              <div className="text-xs font-bold text-muted-foreground mb-3 tracking-widest uppercase">
                Step 0{i + 1}
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3 text-foreground">
                {step.title}
              </h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">     
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
