import { motion } from "motion/react";
import { 
  Map, 
  Navigation, 
  Scan, 
  Coins, 
  TrendingUp, 
  CloudRain, 
  History, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight,
  Rocket
} from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section id="home" className="relative min-height-screen pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-cyan/20 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-blue/20 blur-[120px] rounded-full -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-cyan">Mauritius Innovation 2026</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
            Discover Mauritius <br />
            <span className="text-gradient">Smarter with AI</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-lg leading-relaxed">
            VoyageMU transforms tourism through intelligent planning, environmental engagement, and real-time AI assistance.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="https://VoyageMU.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-brand-cyan text-dark-bg font-bold flex items-center gap-2 hover:bg-brand-cyan/90 transition-all hover:scale-105 active:scale-95"
            >
              Launch Prototype <Rocket className="w-4 h-4" />
            </a>
            <Link 
              to="/report"
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 font-bold transition-all hover:scale-105 active:scale-95"
            >
              View Report
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group"
        >
          <div className="relative z-10 glass rounded-3xl p-4 overflow-hidden shadow-2xl shadow-brand-cyan/20">
            <img 
              src="https://images.unsplash.com/photo-1544526226-d4568090ffb8?q=80&w=2574&auto=format&fit=crop" 
              alt="Mauritius Scene" 
              className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-dark-bg via-transparent to-transparent opacity-60" />
            
            {/* Floating Elements */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-10 -left-6 glass-dark p-4 rounded-2xl border-white/20 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-cyan/20 flex items-center justify-center text-brand-cyan font-bold">
                  98%
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase font-bold tracking-widest leading-none mb-1">Eco-Score</div>
                  <div className="text-sm font-bold">Le Morne</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-10 -right-6 glass-dark p-4 rounded-2xl border-white/20 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-blue/20 flex items-center justify-center text-brand-blue">
                   <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase font-bold tracking-widest leading-none mb-1">Reward</div>
                  <div className="text-sm font-bold">+250 Dodo Coins</div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="absolute -inset-1 bg-linear-to-r from-brand-cyan via-brand-turquoise to-brand-blue rounded-3xl blur-[20px] opacity-20 -z-10 group-hover:opacity-40 transition-opacity" />
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="group relative p-8 rounded-3xl glass-dark border-white/5 hover:border-brand-cyan/30 transition-all duration-500 overflow-hidden"
  >
    <div className="absolute inset-0 bg-linear-to-br from-brand-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="relative z-10">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-cyan/10 transition-all duration-500">
        <Icon className="w-6 h-6 text-brand-cyan" />
      </div>
      <h3 className="text-xl font-display font-bold mb-3 group-hover:text-brand-cyan transition-colors">{title}</h3>
      <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">{desc}</p>
    </div>
  </motion.div>
);

const Features = () => {
  const features = [
    { icon: Map, title: "AI Trip Planner", desc: "Hyper-personalized itineraries based on your interests, pace, and current island events.", delay: 0.1 },
    { icon: Navigation, title: "Smart Navigation", desc: "Real-time route optimization considering local traffic patterns and scenic shortcuts.", delay: 0.2 },
    { icon: Scan, title: "AI Vision Scanner", desc: "Identify local flora, fauna, and landmarks instantly using your smartphone camera.", delay: 0.3 },
    { icon: Coins, title: "Dodo Coin Rewards", desc: "Earn gamified rewards for sustainable travel behavior and environmental activities.", delay: 0.4 },
    { icon: Globe, title: "Multilingual AI", desc: "Communicate effortlessly with locals through real-time audio translation in 20+ languages.", delay: 0.5 },
    { icon: TrendingUp, title: "Budget Optimization", desc: "Smart spending analysis helping you get the most value out of your island adventure.", delay: 0.6 },
    { icon: CloudRain, title: "Weather Forecast", desc: "Hyper-local micro-climate alerts to ensure your beach day is never interrupted.", delay: 0.7 },
    { icon: History, title: "Heritage Recognition", desc: "Deep dive into Mauritian history with interactive AI-powered cultural overlays.", delay: 0.8 },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Future of <span className="text-brand-cyan">Exploration</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            We've integrated cutting-edge AI to make your Mauritian journey seamless, sustainable, and unforgettable.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyVoyage = () => {
  const stats = [
    { label: "AI Powered", value: "Real-time" },
    { label: "Eco Rewards", value: "Verified" },
    { label: "Assistance", value: "24/7" },
    { label: "Innovation", value: "2026" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
            Why Choose <br />
            <span className="text-brand-cyan underline decoration-brand-cyan/30 underline-offset-8">VoyageMU?</span>
          </h2>
          <div className="space-y-8">
            {[
              { icon: Zap, title: "AI-Powered Ecosystem", desc: "A unified system that connects local vendors, travelers, and environmental data for a smarter island." },
              { icon: ShieldCheck, title: "Sustainability First", desc: "Our platform incentivizes eco-conscious decisions through the Dodo Coin reward system." },
              { icon: Users, title: "Cultural Inclusion", desc: "We bridge the gap between visitors and locals, promoting authentic cultural learning experiences." }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="grid grid-cols-2 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl glass-dark border-white/5 text-center flex flex-col items-center justify-center"
            >
              <div className="text-3xl font-display font-bold text-brand-cyan mb-2">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-white/40 font-bold">{stat.label}</div>
            </motion.div>
          ))}
          <div className="col-span-2 p-10 rounded-3xl bg-linear-to-br from-brand-cyan to-brand-blue flex flex-col items-center justify-center text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-black/10 transition-all group-hover:scale-110" />
            <div className="relative z-10">
               <h3 className="text-2xl font-display font-bold mb-2">Smart Route Optimization</h3>
               <p className="text-sm text-white/80 max-w-xs">Connecting 500+ Local Businesses via AI</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ReportPreview = () => {
  return (
    <section id="report" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="glass p-12 rounded-[2rem] border-brand-cyan/20"
        >
          <h2 className="text-4xl font-display font-bold mb-6">Strategic Innovation Report</h2>
          <p className="text-white/60 mb-10 max-w-2xl mx-auto">
            Deep dive into the technical architecture, environmental impact studies, and economic roadmap of VoyageMU for the Mauritius 2026 Vision.
          </p>
          <Link 
            to="/report"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand-cyan text-dark-bg font-bold hover:gap-4 transition-all group"
          >
            Read Full Report <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export const HomePage = () => {
  return (
    <>
      <Hero />
      <Features />
      <WhyVoyage />
      <ReportPreview />
      
      {/* Global Scroll Indicator */}
      <motion.div 
        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40 hidden md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/10 flex justify-center p-1">
          <div className="w-1 h-2 bg-brand-cyan rounded-full" />
        </div>
      </motion.div>
    </>
  );
};
