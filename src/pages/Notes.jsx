import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronDown, ChevronUp, Star, Sparkles, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Notes = () => {
  const { subjects } = useApp();
  const navigate = useNavigate();
  const [activeYear, setActiveYear] = useState('all');

  // Group semesters by year
  const semesters = [
    { id: '1-1', name: '1-1 Semester', year: '1st Year' },
    { id: '1-2', name: '1-2 Semester', year: '1st Year' },
    { id: '2-1', name: '2-1 Semester', year: '2nd Year' },
    { id: '2-2', name: '2-2 Semester', year: '2nd Year' },
    { id: '3-1', name: '3-1 Semester', year: '3rd Year' },
    { id: '3-2', name: '3-2 Semester', year: '3rd Year' },
    { id: '4-1', name: '4-1 Semester', year: '4th Year' },
    { id: '4-2', name: '4-2 Semester', year: '4th Year' },
  ];

  // Accordion open/close state for semesters
  const [openSemesters, setOpenSemesters] = useState({
    '1-1': true,
    '1-2': true,
    '2-1': false,
    '2-2': false,
    '3-1': false,
    '3-2': false,
    '4-1': false,
    '4-2': false,
  });

  const toggleSemester = (semId) => {
    setOpenSemesters(prev => ({
      ...prev,
      [semId]: !prev[semId]
    }));
  };

  const getSubjectsBySem = (semId) => {
    return subjects.filter(sub => sub.semester === semId);
  };

  const years = [
    { id: 'all', name: 'All Years' },
    { id: '1st Year', name: '1st Year' },
    { id: '2nd Year', name: '2nd Year' },
    { id: '3rd Year', name: '3rd Year' },
    { id: '4th Year', name: '4th Year' },
  ];

  const filteredSemesters = activeYear === 'all' 
    ? semesters 
    : semesters.filter(sem => sem.year === activeYear);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-primary-50 text-primary-600 font-extrabold text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-primary-100 inline-block">
          Syllabus Notes
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          JNTU Study Notes & Syllabus
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Access high-quality exam notes for CSE, CS, and AI/ML branches. Click on any subject to explore free previews, chapter notes, PYQs, and important questions.
        </p>
      </div>

      {/* Year Filter Tabs */}
      <div className="flex justify-start sm:justify-center overflow-x-auto gap-2.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
        {years.map((y) => (
          <button
            key={y.id}
            onClick={() => {
              setActiveYear(y.id);
              // Auto-expand semesters in active year
              if (y.id !== 'all') {
                const autoOpens = {};
                semesters.forEach(s => {
                  autoOpens[s.id] = s.year === y.id;
                });
                setOpenSemesters(autoOpens);
              }
            }}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap ${
              activeYear === y.id
                ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-md shadow-primary-200'
                : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200'
            }`}
          >
            {y.name}
          </button>
        ))}
      </div>

      {/* Semesters & Subjects List */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {filteredSemesters.map((sem) => {
          const semSubs = getSubjectsBySem(sem.id);
          const isOpen = openSemesters[sem.id];

          return (
            <div key={sem.id} className="bg-white border border-slate-100 rounded-2xl shadow-soft overflow-hidden transition-all duration-300">
              {/* Semester Header */}
              <button
                onClick={() => toggleSemester(sem.id)}
                className="w-full px-6 py-5 bg-gradient-to-r from-slate-50 to-white flex items-center justify-between border-b border-slate-100 hover:bg-slate-50/80 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-sm">
                    Sem {sem.id}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">{sem.name}</h2>
                    <p className="text-xs text-slate-500 font-semibold">{sem.year} • {semSubs.length} Subjects</p>
                  </div>
                </div>
                <div>
                  {isOpen ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
                </div>
              </button>

              {/* Semester Subjects */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-white grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {semSubs.length > 0 ? (
                        semSubs.map((sub) => (
                          <div
                            key={sub.id}
                            onClick={() => navigate(`/subject/${sub.id}`)}
                            className="p-4 bg-slate-50 hover:bg-gradient-to-br hover:from-primary-50/40 hover:to-secondary-50/40 border border-slate-200/60 hover:border-primary-200 rounded-xl cursor-pointer transition-all duration-300 group flex items-start justify-between shadow-sm hover:shadow-md"
                          >
                            <div className="space-y-1 pr-4">
                              <h3 className="font-bold text-slate-800 text-sm group-hover:text-primary-600 transition-colors">
                                {sub.name}
                              </h3>
                              <p className="text-xs text-slate-500 font-semibold flex items-center gap-1.5">
                                <Sparkles className="h-3 w-3 text-accent-500" />
                                <span>Unit-wise PDF & PYQs</span>
                              </p>
                            </div>
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-colors">
                              <BookOpen className="h-4 w-4" />
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="col-span-full py-6 text-center space-y-2">
                          <AlertCircle className="h-8 w-8 text-slate-400 mx-auto" />
                          <p className="text-sm font-semibold text-slate-500">No subjects uploaded for this semester yet.</p>
                        </div>
                      )}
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

export default Notes;
