import { motion } from "motion/react";
import { 
  Users, 
  Rocket, 
  History, 
  Accessibility, 
  Target, 
  Heart, 
  Zap, 
  Code, 
  ArrowRight,
  Sparkles,
  Search,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Globe2
} from "lucide-react";
import { Link } from "react-router-dom";

const AboutSection = ({ children, title, subtitle, icon: Icon, id }: { children: React.ReactNode, title: string, subtitle?: string, icon: any, id: string }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="py-20 md:py-32"
  >
    <div className="flex flex-col items-center text-center mb-16">
      <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-brand-cyan mb-6 shadow-lg shadow-brand-cyan/10">
        <Icon className="w-8 h-8" />
      </div>
      <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">{title}</h2>
      {subtitle && <p className="text-white/40 max-w-2xl text-lg">{subtitle}</p>}
    </div>
    {children}
  </motion.section>
);

export const AboutPage = () => {
  const teamMembers = [
    { name: "MADHOW Shayaan Shameel Mohammad", role: "LEADER", icon: Users },
    { name: "ABDOOL RASSOOL Sheik Taysir Rayyan", role: "TEAM MEMBER", icon: Users },
    { name: "BHOOKHUL Lukshinee", role: "TEAM MEMBER", icon: Users },
    { name: "LADOUCEUR Pearly Cassidy Halisey", role: "TEAM MEMBER", icon: Users },
    { name: "KISSOONDIAL Himesh Khubeedev", role: "TEAM MEMBER", icon: Users }
  ];

  const journeySteps = [
    {
      title: "Conceptualization",
      desc: "Identifying the gap in Mauritius' digital tourism landscape and envisioning an AI-first solution.",
      date: "Month 1, Week 1"
    },
    {
      title: "Iterative Redesign",
      desc: "Balancing complex AI logic with a minimalist, accessible interface through multiple UI/UX pivots.",
      date: "Month 1, Week 3"
    },
    {
      title: "Accessibility Optimization",
      desc: "Simplifying navigation and interactions to ensure every traveler, regardless of tech-savviness, can use the app.",
      date: "Month 2, Week 2"
    },
    {
      title: "Feature Calibration",
      desc: "Rigorous testing of trip orchestration to ensure AI assistance feels human and intuitive.",
      date: "Finale"
    }
  ];

  return (
    <div className="pt-32 pb-20 overflow-hidden bg-dark-bg">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-cyan/5 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-blue/5 blur-[150px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Page Hero */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-32"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-brand-cyan" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-cyan">The Story Behind VoyageMU</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8">
            Turning Vision <br />
            <span className="text-gradient">into Reality</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto leading-relaxed">
            Meet the innovators behind the Team Life Easers, dedicated to redefining tourism through sustainability and artificial intelligence.
          </p>
        </motion.div>

        {/* Team Section */}
        <AboutSection 
          id="team" 
          title="Our Team" 
          subtitle="Team Life Easers: Collaborative innovation for the Learn-AI Innovation Challenge 2026."
          icon={Users}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Team Image / Cards Integration */}
            <div className="space-y-4">
              <div className="p-1 rounded-3xl bg-linear-to-br from-brand-cyan/30 to-transparent group">
                <div className="glass-dark rounded-[calc(1.5rem-4px)] p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Heart className="w-32 h-32 text-brand-cyan" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4 text-brand-cyan">Team Life Easers</h3>
                  <p className="text-white/60 mb-8 max-w-md">
                    Driven by the mission of "Sustainable Tourism & Biosphere Protection," our team combined diverse technical skills with a shared passion for our island's future.
                  </p>
                  
                  <div className="space-y-3">
                    {teamMembers.map((member, i) => (
                      <motion.div 
                        key={member.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl glass-dark border-white/5 hover:border-brand-cyan/20 transition-all"
                      >
                         <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
                           <member.icon className="w-5 h-5" />
                         </div>
                         <div>
                           <div className="text-sm font-bold">{member.name}</div>
                           <div className="text-[10px] text-brand-cyan font-bold tracking-widest">{member.role}</div>
                         </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact/Educator info cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-dark p-6 rounded-2xl border-white/5">
                  <h4 className="text-[10px] uppercase tracking-widest text-brand-cyan font-bold mb-4">Contact Us</h4>
                  <p className="text-sm font-bold mb-1">lc24.madhow.s@gmail.com</p>
                  <p className="text-sm font-bold">+230 58308210</p>
                </div>
                <div className="glass-dark p-6 rounded-2xl border-white/5">
                  <h4 className="text-[10px] uppercase tracking-widest text-brand-cyan font-bold mb-4">Project Educator</h4>
                  <p className="text-sm font-bold mb-1">Miss Abel Anastasia</p>
                  <p className="text-[10px] text-white/40 font-bold tracking-widest uppercase">Leading Innovation</p>
                </div>
              </div>
            </div>

            {/* Visual Placeholder for Team Identity */}
            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="relative rounded-3xl glass p-2 border-brand-cyan/20 overflow-hidden shadow-2xl group"
            >
               <div className="absolute inset-0 bg-brand-cyan/10 blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity" />
               <div className="relative glass-dark rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-8 min-h-[500px]">
                  <Zap className="w-16 h-16 text-brand-cyan animate-pulse" />
                  <h3 className="text-4xl font-display font-bold leading-tight">Empowering a <span className="text-brand-cyan">Greener Mauritius</span></h3>
                  <p className="text-white/50 text-lg">
                    VoyageMU was built with <Heart className="w-4 h-4 inline-block text-red-500 fill-red-500 mx-1" /> by Life Easers to redefine tourism through AI and conservation.
                  </p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full glass border-white/10 text-[10px] font-bold text-white/40">INNOVATION</span>
                    <span className="px-3 py-1 rounded-full glass border-white/10 text-[10px] font-bold text-white/40">DEDICATION</span>
                    <span className="px-3 py-1 rounded-full glass border-white/10 text-[10px] font-bold text-white/40">ACCESSIBILITY</span>
                  </div>
               </div>
            </motion.div>
          </div>
        </AboutSection>

        {/* Development Journey */}
        <AboutSection 
          id="journey" 
          title="Building VoyageMU" 
          subtitle="Approximately 2 months of intense refinement, trial-and-error, and iterative evolution."
          icon={History}
        >
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block" />
            
            <div className="space-y-12">
              {journeySteps.map((step, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1 text-center md:text-left">
                    <div className={`p-8 rounded-3xl glass-dark border-white/5 hover:border-brand-cyan/20 transition-all ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <h4 className="text-2xl font-display font-bold mb-2 text-brand-cyan">{step.title}</h4>
                      <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                      <div className="mt-4 text-[10px] font-bold tracking-widest text-white/20 uppercase">{step.date}</div>
                    </div>
                  </div>
                  <div className="relative z-10 w-12 h-12 rounded-full glass border-brand-cyan/30 flex items-center justify-center shrink-0 bg-dark-bg">
                    <div className="w-3 h-3 rounded-full bg-brand-cyan animate-glow" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </AboutSection>

        {/* Accessibility & UX */}
        <AboutSection 
          id="accessibility" 
          title="Inclusive by Design" 
          subtitle="“AI should assist users, not overwhelm them.”"
          icon={Accessibility}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Smartphone, title: "Mobile Optimized", desc: "Built for seamless experiences on the go, across all island remote zones." },
              { icon: Search, title: "Clean Navigation", desc: "Intuitive structures that reduce cognitive load for non-technical users." },
              { icon: MessageSquare, title: "Simplified Logic", desc: "Complex AI processes distilled into easy-to-understand recommendations." }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-3xl glass-dark border-white/5 hover:border-brand-cyan/20 transition-all text-center group">
                <item.icon className="w-10 h-10 text-brand-cyan mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </AboutSection>

        {/* Mission & Vision */}
        <AboutSection 
          id="vision" 
          title="The Future Vision" 
          subtitle="Beyond the competition: A scalable roadmap for Mauritian tourism."
          icon={Target}
        >
          <div className="bg-linear-to-br from-brand-cyan/10 to-brand-blue/10 rounded-[3rem] p-12 md:p-20 relative overflow-hidden border border-white/5">
             <div className="absolute top-0 right-0 p-12 opacity-5 rotate-12">
               <Globe2 className="w-64 h-64 text-brand-cyan" />
             </div>
             <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                   <h3 className="text-3xl md:text-4xl font-display font-bold mb-8">Elevating Tourism to a Global Gold Standard</h3>
                   <ul className="space-y-6">
                      <li className="flex gap-4">
                        <div className="shrink-0 w-6 h-6 rounded-full bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                           <ShieldCheck className="w-4 h-4" />
                        </div>
                        <p className="text-white/70">Autonomous local vendor integration through smart AI contracts.</p>
                      </li>
                      <li className="flex gap-4">
                        <div className="shrink-0 w-6 h-6 rounded-full bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                           <ShieldCheck className="w-4 h-4" />
                        </div>
                        <p className="text-white/70">Real-time biosphere monitoring alerts for all popular landmarks.</p>
                      </li>
                      <li className="flex gap-4">
                        <div className="shrink-0 w-6 h-6 rounded-full bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                           <ShieldCheck className="w-4 h-4" />
                        </div>
                        <p className="text-white/70">Community-driven cultural content expansion powered by AI verification.</p>
                      </li>
                   </ul>
                </div>
                <div className="glass-dark rounded-3xl p-8 border-brand-cyan/20">
                  <h4 className="font-bold mb-4 italic text-brand-cyan">"Our vision is not just to replace current systems, but to evolve them into a living, breathing ecosystem that respects our environment as much as our guests."</h4>
                  <div className="flex items-center gap-3 mt-6">
                    <div className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center">
                       <Zap className="w-5 h-5 text-brand-cyan" />
                    </div>
                    <div className="text-xs font-bold tracking-widest text-white/40 uppercase">Learn-AI Vision 2026</div>
                  </div>
                </div>
             </div>
          </div>
        </AboutSection>

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-12">Journey into the <span className="text-brand-cyan">Future</span></h3>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="https://VoyageMU.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-10 py-5 rounded-full bg-brand-cyan text-dark-bg font-bold flex items-center justify-center gap-2 hover:bg-brand-cyan/90 transition-all hover:scale-105 active:scale-95"
            >
              Explore Prototype <Rocket className="w-5 h-5" />
            </a>
            <Link 
              to="/report"
              className="px-10 py-5 rounded-full glass border border-white/10 font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
            >
              Read Full Report <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
