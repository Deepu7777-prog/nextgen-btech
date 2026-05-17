import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Instagram, Terminal, ChevronRight, Zap, HeartHandshake, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { APP_CONFIG } from '../config';
import PaymentSection from '../components/PaymentSection';

const Projects = () => {
  const { projects } = useApp();
  const [selectedProject, setSelectedProject] = useState(null);

  const handleInstagramProject = (projTitle) => {
    window.open(APP_CONFIG.instagramUrl, '_blank');
  };

  const handleInstagramCustom = () => {
    window.open(APP_CONFIG.instagramUrl, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-primary-50 text-primary-600 font-extrabold text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-primary-100 inline-block">
          Academic Projects
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Ready-to-Submit BTech Projects
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Premium mini & major projects completely verified with working source code, PPT presentation slides, and installation setup guidebooks. Guarantee full marks in your project review.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="card-premium p-6 flex flex-col justify-between h-[380px] hover:scale-[1.03] transition-all relative group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-slate-100 text-slate-700 font-extrabold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full border border-slate-200">
                  {proj.tech}
                </span>
                <span className="text-primary-600 font-extrabold text-sm sm:text-base">
                  ₹{proj.price}
                </span>
              </div>
              
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg group-hover:text-primary-600 transition-colors">
                {proj.title}
              </h3>
              
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-4">
                {proj.desc}
              </p>
            </div>

            <div className="space-y-2.5 pt-4">
              <button
                onClick={() => setSelectedProject(proj)}
                className="w-full btn-secondary py-2.5 text-xs font-semibold"
              >
                <span>View Payment QR</span>
              </button>
              
              <button
                onClick={() => handleInstagramProject(proj.title)}
                className="w-full btn-whatsapp py-2.5 text-xs font-semibold !bg-gradient-to-tr !from-pink-500 !to-orange-500 hover:scale-105 text-white"
              >
                <Instagram className="h-4 w-4" />
                <span>Get on Instagram</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Payment Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-600 p-2 rounded-full transition-colors"
              >
                ✕
              </button>
              <PaymentSection itemName={selectedProject.title} price={selectedProject.price} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Extra Service Custom Project */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-premium">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full filter blur-3xl opacity-50 -mr-16 -mt-16"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="bg-primary-500/20 text-primary-300 border border-primary-500/30 px-3 py-1 rounded-full text-xs font-bold w-fit flex items-center gap-1.5">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>Tailored Service</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">We Can Build Your Custom Project</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Have a unique topic choice or custom problem statement from your college? Our developer team can write original source code, set up databases, design high-fidelity slides, and record complete run demonstrations.
            </p>
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              {[
                "100% Unique Codebase",
                "Full Review Guide",
                "Free Code Explanation",
                "Presentation Slides Included"
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
                  <CheckCircle className="h-4 w-4 text-accent-400 flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-shrink-0 w-full lg:w-auto">
            <button
              onClick={handleInstagramCustom}
              className="w-full lg:w-auto btn-whatsapp px-8 py-4 text-base font-bold shadow-lg hover:scale-105 transition-all !bg-gradient-to-tr !from-pink-500 !to-orange-500 text-white"
            >
              <Instagram className="h-5 w-5" />
              <span>Discuss Project on Instagram</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
  
