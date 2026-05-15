import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Target, 
  Cpu, 
  Layers, 
  Sparkles, 
  Leaf, 
  BarChart3, 
  Smartphone, 
  Globe2, 
  AlertCircle,
  FileText,
  Rocket,
  ChevronRight,
  Download
} from "lucide-react";

const ReportSection = ({ children, title, icon: Icon, id }: { children: React.ReactNode, title: string, icon: any, id: string }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="py-16 md:py-24 border-b border-white/5 last:border-0"
  >
    <div className="flex items-center gap-4 mb-8">
      <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-brand-cyan">
        <Icon className="w-6 h-6" />
      </div>
      <h2 className="text-3xl font-display font-bold">{title}</h2>
    </div>
    <div className="prose prose-invert max-w-none prose-p:text-white/60 prose-p:leading-relaxed prose-li:text-white/60">
      {children}
    </div>
  </motion.section>
);

export const ReportPage = () => {
  return (
    <div className="pt-32 pb-20 overflow-hidden bg-dark-bg">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cyan/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-blue/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Hero Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 mb-6">
            <Sparkles className="w-3 h-3 text-brand-cyan" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-cyan">Learn-AI Competition 2026</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Technical & <span className="text-gradient">Strategic Report</span>
          </h1>
          <p className="text-xl text-white/40 max-w-2xl mx-auto">
            A comprehensive overview of the VoyageMU ecosystem: Redefining Mauritian tourism through artificial intelligence and sustainable innovation.
          </p>
        </motion.div>

        {/* Introduction */}
        <ReportSection id="introduction" title="Introduction" icon={FileText}>
          <p>
            VoyageMU is a pioneering AI-driven tourism ecosystem designed specifically for the unique landscape of Mauritius. In an era where travel is increasingly digital, VoyageMU seeks to bridge the gap between traditional tourism and the future of smart, sustainable exploration. Our platform leverages cutting-edge generative AI, real-time data processing, and gamified environmental incentives to create an unparalleled travel experience.
          </p>
          <p>
            As Mauritius positions itself as a tech hub in Africa, VoyageMU aligns with the national "Smart Island" vision, ensuring that the tourism sector—the backbone of our economy—remains competitive, innovative, and resilient.
          </p>
        </ReportSection>

        {/* Problem Analysis */}
        <ReportSection id="problem" title="Problem Analysis" icon={AlertCircle}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
            <div className="glass-dark p-6 rounded-2xl border-white/5">
              <h4 className="text-brand-cyan font-bold mb-2">Digital Fragmentation</h4>
              <p className="text-xs text-white/50">Current tourism services operate in silos, requiring travelers to juggle multiple apps and platforms, leading to friction and lost opportunities for local business discovery.</p>
            </div>
            <div className="glass-dark p-6 rounded-2xl border-white/5">
              <h4 className="text-brand-cyan font-bold mb-2">Environmental Strain</h4>
              <p className="text-xs text-white/50">Mass tourism often leads to uneven visitor distribution and environmental degradation at popular sites, without a direct mechanism to incentivize conservation.</p>
            </div>
            <div className="glass-dark p-6 rounded-2xl border-white/5">
              <h4 className="text-brand-cyan font-bold mb-2">Language Barriers</h4>
              <p className="text-xs text-white/50">While hospitality staff are multilingual, deeper cultural exchange with local artisans and off-the-beaten-path communities is often hindered by language gaps.</p>
            </div>
            <div className="glass-dark p-6 rounded-2xl border-white/5">
              <h4 className="text-brand-cyan font-bold mb-2">Inefficient Routing</h4>
              <p className="text-xs text-white/50">Travelers often stick to standard routes, missing local gems and contributing to traffic congestion in key areas like Grand Baie or Port Louis.</p>
            </div>
          </div>
        </ReportSection>

        {/* System Architecture */}
        <ReportSection id="architecture" title="System Architecture" icon={Cpu}>
          <p>
            VoyageMU utilizes a multi-layered cloud-native architecture powered by Google Cloud Platform and Gemini AI modules. Our core engine integrates several key data streams:
          </p>
          <ul className="list-disc pl-6 space-y-4">
            <li><strong>AI Logic Layer:</strong> Utilizing Gemini Flash for high-speed reasoning and Pro for complex trip orchestration.</li>
            <li><strong>Real-Time Data Lake:</strong> Aggregates live traffic, weather data, and local event feeds.</li>
            <li><strong>Edge Vision Module:</strong> Lightweight ML models for instant flora and landmark identification via device cameras.</li>
            <li><strong>Relational DB Core:</strong> Securely managing user preferences and interaction history without compromising privacy.</li>
          </ul>
        </ReportSection>

        {/* Core Functionalities */}
        <ReportSection id="functionalities" title="Core Functionalities" icon={Layers}>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-2 flex-shrink-0" />
              <div>
                <h4 className="font-bold">Dynamic Itinerary Synthesis</h4>
                <p className="text-sm text-white/60 italic">Real-time scheduling that adapts to missed connections, weather changes, or sudden local festivities.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-2 flex-shrink-0" />
              <div>
                <h4 className="font-bold">Smart Concierge Interface</h4>
                <p className="text-sm text-white/60 italic">A 24/7 AI companion that acts not just as a search engine, but as a local friend providing insider tips.</p>
              </div>
            </div>
          </div>
        </ReportSection>

        {/* Innovative Features */}
        <ReportSection id="innovation" title="Innovative Features" icon={Rocket}>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <h4 className="text-brand-cyan font-bold flex items-center gap-2 mb-2">AI Heritage Lens <Target className="w-4 h-4" /></h4>
                <p className="text-sm text-white/50 leading-relaxed">Augmented Reality overlays that show historical Port Louis or Le Morne through the ages, narrated by AI-reconstructed historical figures.</p>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <h4 className="text-brand-cyan font-bold flex items-center gap-2 mb-2">Hyper-Local Translation <Globe2 className="w-4 h-4" /></h4>
                <p className="text-sm text-white/50 leading-relaxed">Context-aware Mauritian Creole translation that understands local nuances and slang, fostering genuine human connection.</p>
              </div>
           </div>
        </ReportSection>

        {/* Dodo Coins */}
        <ReportSection id="environment" title="Dodo Coins & Impact" icon={Leaf}>
          <p>
            The <strong>Dodo Coin Reward System</strong> is our flagship sustainability initiative. It transforms environmental responsibility into a rewarding game. 
          </p>
          <div className="glass p-8 rounded-3xl my-8 border-brand-turquoise/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <div className="text-3xl font-display font-bold text-brand-turquoise">30% Carbon Reduction</div>
                <div className="text-xs uppercase tracking-widest text-white/40">Target by 2027</div>
              </div>
              <div className="h-10 w-[1px] bg-white/10 hidden md:block" />
              <div className="text-center md:text-left">
                <div className="text-3xl font-display font-bold text-brand-turquoise">500+ Partners</div>
                <div className="text-xs uppercase tracking-widest text-white/40">Local Merchants Joined</div>
              </div>
            </div>
          </div>
          <p>
            Coins are earned by: Using public transport, visiting eco-parks, participating in beach cleanups, or dining at certified sustainable local eateries. Coins can be redeemed for discounts at local markets or exclusive "AI-Guided Hidden Gem" tours.
          </p>
        </ReportSection>

        {/* Comparative Advantage */}
        <ReportSection id="advantage" title="Comparative Advantage" icon={Target}>
          <p>
            Unlike global platforms that treat Mauritius as just another destination, VoyageMU is "Island-Aware." We prioritize local, authentic experiences over mass-market tourism icons. Our AI understands the topography, the seasonal wind patterns for surfing, and the specific "Island Time" lifestyle that makes Mauritius special.
          </p>
        </ReportSection>

        {/* User Experience */}
        <ReportSection id="ux" title="UX & Accessibility" icon={Smartphone}>
          <p>
            Designed with a "Mobile-First, Offline-Capable" philosophy. We recognize that connectivity can vary in the mountains or on remote islets. Our UI focuses on high contrast for outdoor use and voice-first interaction for easy accessibility for elderly travelers or those with visual impairments.
          </p>
        </ReportSection>

        {/* Ethical Impact */}
        <ReportSection id="impact" title="Social & Ethical Impact" icon={BarChart3}>
          <p>
            VoyageMU is built on principles of <strong>Data Ethics</strong> and <strong>Equitable Wealth Distribution</strong>. We ensure that AI recommendations don't just favor high-paying advertisers, but instead highlight micro-entrepreneurs who represent the true spirit of Mauritius.
          </p>
        </ReportSection>

        {/* Challenges */}
        <ReportSection id="challenges" title="Challenges & Limitations" icon={ShieldCheck}>
          <ul className="list-disc pl-6 space-y-4">
            <li><strong>Data Privacy:</strong> Balancing personalization with strict GDPR and local data protection compliance.</li>
            <li><strong>Infrastructure:</strong> Constant syncing required between disparate local business systems.</li>
            <li><strong>AI Hallucinations:</strong> Guarding heritage data against inaccurate AI-generated historical claims.</li>
          </ul>
        </ReportSection>

        {/* Conclusion */}
        <ReportSection id="conclusion" title="Conclusion" icon={Rocket}>
          <p>
            VoyageMU is more than just a travel app; it is a strategic asset for the future of Mauritius. By embracing AI, we don't just automate tourism—we humanize it, sustain it, and elevate it to a global gold standard for smart island nations.
          </p>
        </ReportSection>

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[2rem] bg-linear-to-br from-brand-cyan to-brand-blue text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-black/10 transition-transform group-hover:scale-110" />
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-bold mb-6">Experience the Future Today</h2>
            <p className="text-white/80 mb-10 max-w-lg mx-auto">
              Our live prototype demonstrates the core AI trip orchestration and the Dodo Coin ecosystem in action.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a 
                href="https://VoyageMU.vercel.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-10 py-5 rounded-full bg-dark-bg text-white font-bold flex items-center justify-center gap-2 hover:bg-dark-bg/80 transition-all hover:scale-105 active:scale-95"
              >
                Launch Live Prototype <Rocket className="w-5 h-5" />
              </a>
              <a 
                href="/Report.docx" 
                download
                className="px-10 py-5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan font-bold flex items-center justify-center gap-2 hover:bg-brand-cyan/20 transition-all hover:scale-105 active:scale-95"
              >
                Download Report <Download className="w-5 h-5" />
              </a>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-10 py-5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 font-bold hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
              >
                Return to Top
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating TOC for desktop */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4 text-[10px] uppercase tracking-widest font-bold text-white/20">
         {[
           { id: 'introduction', label: 'Intro' },
           { id: 'problem', label: 'Problem' },
           { id: 'architecture', label: 'Tech' },
           { id: 'innovation', label: 'Innovation' },
           { id: 'environment', label: 'Impact' },
           { id: 'conclusion', label: 'Conclusion' }
         ].map(item => (
           <a 
             key={item.id} 
             href={`#${item.id}`}
             className="hover:text-brand-cyan transition-colors vertical-text"
           >
             {item.label}
           </a>
         ))}
      </div>
    </div>
  );
};
