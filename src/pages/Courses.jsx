import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Terminal, Code, GraduationCap, ChevronDown, ChevronUp, Link as LinkIcon, Compass, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Courses = () => {
  const { courses } = useApp();
  const [expandedCourse, setExpandedCourse] = useState(null);

  const toggleCourse = (id) => {
    setExpandedCourse(expandedCourse === id ? null : id);
  };

  const getCourseIcon = (title) => {
    if (title.includes('HTML')) return <Code className="h-6 w-6 text-primary-500" />;
    if (title.includes('Python')) return <Terminal className="h-6 w-6 text-secondary-500" />;
    if (title.includes('Java')) return <GraduationCap className="h-6 w-6 text-orange-500" />;
    return <Compass className="h-6 w-6 text-accent-500" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-primary-50 text-primary-600 font-extrabold text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-primary-100 inline-block">
          Free Crash Courses
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Curated CSE Skill Roadmaps
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Skip expensive coding institutes! Access verified roadmap chapters, step-by-step career syllabi, and official documentation links to build real-world systems.
        </p>
      </div>

      {/* Courses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {courses.map((course) => {
          const isExpanded = expandedCourse === course.id;
          return (
            <div
              key={course.id}
              className="bg-white border border-slate-100 rounded-3xl shadow-soft hover:shadow-premium transition-all duration-300 overflow-hidden"
            >
              {/* Header Toggler */}
              <button
                onClick={() => toggleCourse(course.id)}
                className="w-full p-6 flex items-start justify-between text-left gap-4 hover:bg-slate-50/60 transition-colors"
              >
                <div className="flex gap-4">
                  <div className="p-3 bg-slate-50 rounded-2xl flex-shrink-0 border border-slate-100 shadow-sm">
                    {getCourseIcon(course.title)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-base sm:text-lg">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-semibold mt-1 flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-accent-500" />
                      <span>{course.roadmap.length} Learning Milestones</span>
                    </p>
                  </div>
                </div>
                <div className="mt-2 text-slate-400">
                  {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
              </button>

              {/* Collapsible Roadmap */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-slate-50 space-y-6 bg-slate-50/20">
                      {/* Roadmap Steps */}
                      <div className="space-y-4">
                        <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">
                          Syllabus Roadmap
                        </h4>
                        <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                          {course.roadmap.map((step, idx) => (
                            <div key={idx} className="flex gap-4 relative">
                              <div className="w-6 h-6 rounded-full bg-white border border-slate-300 text-slate-600 font-bold text-xs flex items-center justify-center z-10 shadow-sm">
                                {idx + 1}
                              </div>
                              <p className="text-slate-600 text-sm py-0.5 font-medium">
                                {step}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Resources Links */}
                      <div className="space-y-3 pt-3 border-t border-slate-100">
                        <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">
                          Suggested Web Resources
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {course.resources.map((res, i) => (
                            <a
                              key={i}
                              href={res.url}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center justify-between p-3 bg-white hover:bg-primary-50/40 border border-slate-200/60 hover:border-primary-200 rounded-xl transition-all text-xs font-bold text-slate-700 hover:text-primary-600 shadow-sm group"
                            >
                              <span className="truncate">{res.name}</span>
                              <LinkIcon className="h-3.5 w-3.5 text-slate-400 group-hover:text-primary-600 flex-shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Courses;
