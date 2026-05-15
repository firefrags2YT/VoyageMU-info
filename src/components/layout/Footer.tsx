import { Github, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 relative bg-dark-bg/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded bg-linear-to-br from-brand-cyan to-brand-blue flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <span className="text-2xl font-display font-bold tracking-tight text-white">
                Voyage<span className="text-brand-cyan">MU</span>
              </span>
            </Link>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              Building the future of smart, sustainable, and inclusive tourism in the heart of the Indian Ocean.
            </p>
            <div className="flex gap-4">
               {[Twitter, Github, Linkedin].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
                   <Icon className="w-5 h-5 text-white/60" />
                 </a>
               ))}
            </div>
          </div>

          <div>
             <h4 className="font-bold mb-6 text-white/90">Platform</h4>
             <ul className="space-y-4 text-sm text-white/40">
               <li><Link to="/" className="hover:text-brand-cyan transition-colors">Trip Planner</Link></li>
               <li><Link to="/" className="hover:text-brand-cyan transition-colors">AI Assistant</Link></li>
               <li><Link to="/" className="hover:text-brand-cyan transition-colors">Local Markets</Link></li>
               <li><a href="#" className="hover:text-brand-cyan transition-colors">Sustainability</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold mb-6 text-white/90">Resources</h4>
             <ul className="space-y-4 text-sm text-white/40">
               <li><a href="#" className="hover:text-brand-cyan transition-colors">Documentation</a></li>
               <li><Link to="/report" className="hover:text-brand-cyan transition-colors">Impact Report</Link></li>
               <li><a href="#" className="hover:text-brand-cyan transition-colors">Privacy Policy</a></li>
               <li><a href="#" className="hover:text-brand-cyan transition-colors">Media Kit</a></li>
             </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-white/30">
          <div>&copy; 2026 VoyageMU. All rights reserved.</div>
          <div>Built for Learn-AI Competition 2026</div>
        </div>
      </div>
    </footer>
  );
};
