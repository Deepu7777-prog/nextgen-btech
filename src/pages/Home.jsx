import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Code, Trophy, ArrowRight, Instagram, CheckCircle, Star, Sparkles, Zap, GraduationCap } from 'lucide-react';
import { APP_CONFIG } from '../config';

const Home = () => {
  const navigate = useNavigate();

  const handleInstagram = () => {
    window.open(APP_CONFIG.instagramUrl, '_blank');
  };

  const features = [
    {
      icon: <BookOpen className="h-6 w-6 text-primary-500" />,
      title: "JNTU Syllabus Notes",
      desc: "Comprehensive Unit-wise notes for CSE and allied branches. Access first chapters completely FREE.",
      path: "/notes"
    },
    {
      icon: <Code className="h-6 w-6 text-secondary-500" />,
      title: "BTech Projects",
      desc: "Fully functional mini & major projects built in Python, Java, or Web. Zero hassle, ready for presentations.",
      path: "/projects"
    },
    {
      icon: <Trophy className="h-6 w-6 text-accent-500" />,
      title: "Career & Gate Roadmaps",
      desc: "Detailed guides for landing software engineer internships, top web resources, and GATE syllabus guides.",
      path: "/career"
    }
  ];

  const steps = [
    { step: "01", title: "Select Semester / Resource", desc: "Browse notes by semester or pick custom projects from our showcase." },
    { step: "02", title: "Try Free Previews", desc: "Read first chapters completely free to inspect the high-quality layout." },
    { step: "03", title: "Order via Instagram", desc: "Chat directly with us to clarify doubts or purchase custom assets." },
    { step: "04", title: "Instant Delivery", desc: "Make a quick secure payment and receive download access in 5 minutes." }
  ];

  const testimonials = [
    {
      name: "Sandeep Kumar",
      dept: "JNTUH CSE (2025)",
      rating: 5,
      text: "NextGen BTech is a lifesaver! The Operating Systems and FLAT notes saved me during the external exams. Highly recommend the Insta delivery, super fast response."
    },
    {
      name: "Ananya Reddy",
      dept: "JNTU AI/ML (2026)",
      rating: 5,
      text: "The Python ML crop prediction project was outstanding. I got full marks in my mini project review. They provided code, slides, and guided me on how to run it!"
    },
    {
      name: "Sai Kiran",
      dept: "JNTU CSE (2025)",
      rating: 5,
      text: "The GATE preparation guide and suggested web resources on the career page are extremely well organized. Saved me hours of search."
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:py-32 overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/20 to-white">
        {/* Animated circles background */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-200/30 rounded-full filter blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-100/30 rounded-full filter blur-3xl opacity-60"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-bold"
            >
              <Sparkles className="h-4 w-4 text-indigo-600 animate-spin" />
              <span>Tailored for JNTU CSE & Allied Branches (AI/ML)</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight"
            >
              NextGen BTech –{' '}
              <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Notes, Projects & Career Growth
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              Everything you need to pass engineering exams, build stunning academic projects, and land high-paying software jobs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
            >
              <button
                onClick={() => navigate('/notes')}
                className="w-full sm:w-auto btn-primary px-8 py-4 text-base"
              >
                <span>Explore Notes</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={handleInstagram}
                className="w-full sm:w-auto btn-whatsapp px-8 py-4 text-base !bg-gradient-to-tr !from-pink-500 !to-orange-500 hover:scale-105"
              >
                <Instagram className="h-5 w-5" />
                <span>Chat on Instagram</span>
              </button>
            </motion.div>

            {/* Quick stats / trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-3xl mx-auto border-t border-slate-100"
            >
              {[
                { number: "100%", label: "JNTUH Syllabus Match" },
                { number: "FREE", label: "Chapter 1 Preview" },
                { number: "5-Mins", label: "Instant Access" },
                { number: "1000+", label: "Happy Students" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl sm:text-2xl font-extrabold text-primary-600">{stat.number}</div>
                  <div className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Complete Academic Companion</h2>
          <p className="text-slate-500 text-base">We provide all essential toolkits for a CSE engineering student to excel in their academic journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              onClick={() => navigate(feature.path)}
              className="card-premium p-8 cursor-pointer group"
            >
              <div className="bg-slate-50 group-hover:bg-primary-50 p-3 rounded-2xl w-fit transition-colors duration-300 mb-6 border border-slate-100">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {feature.desc}
              </p>
              <span className="text-primary-600 font-bold text-sm inline-flex items-center gap-1 group-hover:underline">
                <span>Access Resource</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-800/20 rounded-full filter blur-3xl opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-accent-400 font-bold text-xs uppercase tracking-wider bg-accent-400/10 px-3 py-1 rounded-full border border-accent-400/20">
              Super Simple Setup
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-4 mb-4">How NextGen BTech Works</h2>
            <p className="text-slate-400 text-base">Zero complicated log ins. Direct syllabus downloads, fast Instagram delivery, high-quality trust.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-slate-800/40 border border-slate-800 rounded-2xl p-6 relative">
                <div className="text-4xl font-black text-slate-700/50 mb-4">{step.step}</div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => navigate('/notes')}
              className="btn-accent px-8 py-3.5 text-base rounded-xl mx-auto font-bold flex items-center justify-center gap-2"
            >
              <Zap className="h-5 w-5" />
              <span>Browse Notes Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Loved by BTech Students</h2>
          <p className="text-slate-500 text-base">Here is what CSE and allied branch students are saying about our notes and prompt deliveries.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-soft space-y-4">
              <div className="flex gap-1">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-600 text-sm italic leading-relaxed">
                "{test.text}"
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="bg-gradient-to-tr from-primary-100 to-secondary-100 h-10 w-10 rounded-full flex items-center justify-center font-bold text-primary-700 text-sm">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{test.name}</h4>
                  <p className="text-xs text-slate-500 font-semibold">{test.dept}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final Insta CTA Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-premium">
          {/* Blur patterns */}
          <div className="absolute top-0 left-0 w-36 h-36 bg-white/10 rounded-full filter blur-2xl -ml-16 -mt-16"></div>
          <div className="absolute bottom-0 right-0 w-36 h-36 bg-white/10 rounded-full filter blur-2xl -mr-16 -mb-16"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <GraduationCap className="h-12 w-12 mx-auto text-white" />
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Pass Your Exams & Master Skills with NextGen BTech
            </h2>
            <p className="text-primary-100 text-base sm:text-lg">
              Get immediate study guidance, verified PDF chapter notes, and complete seminar/mini-projects right on Instagram.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => navigate('/notes')}
                className="bg-white hover:bg-slate-50 text-primary-700 font-bold px-8 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
              >
                Explore Semesters
              </button>
              <button
                onClick={handleInstagram}
                className="btn-whatsapp px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 font-bold shadow-md hover:scale-105 transition-all !bg-gradient-to-tr !from-pink-500 !to-orange-500 text-white"
              >
                <Instagram className="h-5 w-5" />
                <span>Contact via Instagram</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
