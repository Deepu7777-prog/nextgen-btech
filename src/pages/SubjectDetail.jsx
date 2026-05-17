import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, FileText, Lock, FileDown, Instagram, ChevronRight, HelpCircle, GraduationCap, Award, Info, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { APP_CONFIG } from '../config';
import PaymentSection from '../components/PaymentSection';

const SubjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { subjects, chapters, content } = useApp();
  
  const [activeTab, setActiveTab] = useState('chapters');
  const [showPayment, setShowPayment] = useState(false);
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [selectedFreeChapter, setSelectedFreeChapter] = useState(null);

  // Find current subject
  const subject = subjects.find(sub => sub.id === id);

  if (!subject) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Subject Not Found</h2>
        <p className="text-slate-500">The subject you are trying to access does not exist or has been removed.</p>
        <button onClick={() => navigate('/notes')} className="btn-primary mx-auto">
          Back to Notes
        </button>
      </div>
    );
  }

  // Get resources for this subject
  const subjectChapters = chapters.filter(ch => ch.subject_id === subject.id);
  
  // Get content types
  const topicsContent = content.find(c => c.subject_id === subject.id && c.type === 'topics');
  const pyqContent = content.find(c => c.subject_id === subject.id && c.type === 'pyq');
  const questionsContent = content.find(c => c.subject_id === subject.id && c.type === 'questions');

  const handleInstagramPurchase = (chTitle) => {
    window.open(APP_CONFIG.instagramUrl, '_blank');
  };

  const handleViewFree = (ch) => {
    setLoadingDemo(true);
    setSelectedFreeChapter(ch);
    setTimeout(() => {
      setLoadingDemo(false);
    }, 1200);
  };

  const tabs = [
    { id: 'chapters', name: 'Chapters & PDFs', icon: <BookOpen className="h-4.5 w-4.5" /> },
    { id: 'topics', name: 'Important Topics', icon: <FileText className="h-4.5 w-4.5" /> },
    { id: 'pyq', name: 'PYQs (JNTU)', icon: <Award className="h-4.5 w-4.5" /> },
    { id: 'questions', name: 'Important Qs', icon: <HelpCircle className="h-4.5 w-4.5" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Subject Header */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-premium p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full filter blur-3xl opacity-40 -mr-8 -mt-8"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <span className="bg-primary-50 text-primary-600 font-extrabold text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-primary-100 inline-block">
              Semester {subject.semester}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{subject.name}</h1>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl">
              Verified chapter notes, custom important questions, and actual JNTU previous year question sheets. Completely matches newest R22/R18 syllabus guidelines.
            </p>
          </div>

          <div className="flex-shrink-0">
            <button
              onClick={() => setShowPayment(!showPayment)}
              className="w-full md:w-auto btn-primary px-6 py-3"
            >
              <span>Unlock All Chapters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Payment Section (Conditional Dropdown) */}
      <AnimatePresence>
        {showPayment && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <PaymentSection itemName={`${subject.name} Premium Notes`} price={99} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Tabs (Mobile: horizontal scroll, Desktop: sidebar list) */}
        <div className="lg:col-span-3 flex lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-2 lg:pb-0 scrollbar-none border-b lg:border-b-0 border-slate-100 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-bold whitespace-nowrap lg:w-full transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-md shadow-primary-200'
                  : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-800 border border-slate-100'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Details View */}
        <div className="lg:col-span-9 bg-white rounded-3xl border border-slate-100 shadow-premium p-6 sm:p-8 min-h-[400px]">
          {activeTab === 'chapters' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-2">Syllabus Chapters</h2>
                <p className="text-slate-500 text-xs sm:text-sm">Read free trial chapters immediately. Pay once to unlock locked premium Unit chapters.</p>
              </div>

              <div className="space-y-4">
                {subjectChapters.length > 0 ? (
                  subjectChapters.map((ch) => (
                    <div
                      key={ch.id}
                      className="border border-slate-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-300 hover:border-slate-200 relative overflow-hidden"
                    >
                      {/* Left: Info */}
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl flex-shrink-0 ${
                          ch.is_free ? 'bg-accent-50 text-accent-600' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {ch.is_free ? <BookOpen className="h-5 w-5" /> : <Lock className="h-5 w-5 text-slate-400" />}
                        </div>
                        <div>
                          <h3 className={`font-bold text-sm sm:text-base ${ch.is_free ? 'text-slate-800' : 'text-slate-400'}`}>
                            {ch.title}
                          </h3>
                          <p className="text-xs text-slate-400 font-semibold mt-1">
                            {ch.is_free ? 'Completely FREE Access' : `Premium Syllabus Content • ₹${ch.price}`}
                          </p>
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="flex items-center gap-2 mt-2 sm:mt-0">
                        {ch.is_free ? (
                          <button
                            onClick={() => handleViewFree(ch)}
                            className="w-full sm:w-auto btn-secondary py-2.5 px-4 text-xs flex items-center justify-center gap-1.5"
                          >
                            <FileDown className="h-4.5 w-4.5" />
                            <span>Download PDF</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleInstagramPurchase(ch.title)}
                            className="w-full sm:w-auto btn-whatsapp py-2.5 px-4 text-xs flex items-center justify-center gap-1.5 !bg-gradient-to-tr !from-pink-500 !to-orange-500 hover:scale-105"
                          >
                            <Instagram className="h-4.5 w-4.5" />
                            <span>Unlock on Instagram</span>
                          </button>
                        )}
                      </div>

                      {/* Locked blur preview representation if locked */}
                      {!ch.is_free && (
                        <div className="absolute inset-0 bg-slate-50/10 pointer-events-none opacity-5 backdrop-blur-[2px]"></div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 space-y-4">
                    <BookOpen className="h-10 w-10 text-slate-300 mx-auto" />
                    <p className="text-slate-500 font-bold">No chapters uploaded yet for this subject.</p>
                    <button
                      onClick={() => handleInstagramPurchase("Syllabus")}
                      className="btn-whatsapp py-2.5 px-5 mx-auto text-xs !bg-gradient-to-tr !from-pink-500 !to-orange-500 hover:scale-105 text-white"
                    >
                      <Instagram className="h-4 w-4" />
                      <span>Request Syllabus notes on Instagram</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'topics' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-2">Important Syllabus Topics</h2>
                <p className="text-slate-500 text-xs sm:text-sm">High weightage topics that JNTUH frequently asks from each Unit.</p>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                {topicsContent ? (
                  <pre className="font-sans text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                    {topicsContent.text}
                  </pre>
                ) : (
                  <div className="space-y-3">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      • Overview of Key Unit Theories & Systems<br />
                      • Highly repeated structures & models<br />
                      • Detailed algorithms & flowcharts
                    </p>
                    <div className="p-4 bg-yellow-50 rounded-xl flex gap-2.5 text-xs text-yellow-800 border border-yellow-100">
                      <Info className="h-4 w-4 text-yellow-600 flex-shrink-0" />
                      <span>More detailed unit topics list is included in the premium Notes PDF.</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'pyq' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-2">Previous Year Questions (PYQs)</h2>
                <p className="text-slate-500 text-xs sm:text-sm">Collection of actual external questions asked in previous JNTU semesters.</p>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                {pyqContent ? (
                  <pre className="font-sans text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                    {pyqContent.text}
                  </pre>
                ) : (
                  <div className="text-center py-8 space-y-3">
                    <FileText className="h-10 w-10 text-slate-300 mx-auto" />
                    <p className="text-sm font-semibold text-slate-500">PYQ Question papers are locked inside the premium notes bundle.</p>
                    <button
                      onClick={() => handleInstagramPurchase("PYQ Sheets")}
                      className="btn-whatsapp py-2.5 px-5 mx-auto text-xs !bg-gradient-to-tr !from-pink-500 !to-orange-500 hover:scale-105 text-white"
                    >
                      <Instagram className="h-4 w-4" />
                      <span>Get complete JNTU PYQ bank on Instagram</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-2">Important Passing Questions</h2>
                <p className="text-slate-500 text-xs sm:text-sm">Verify and revise these critical long & short questions to guarantee passing marks.</p>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                {questionsContent ? (
                  <pre className="font-sans text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                    {questionsContent.text}
                  </pre>
                ) : (
                  <div className="space-y-3">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      1. Discuss Architecture details with neat block diagrams. (10 Marks)<br />
                      2. Differentiate between static and dynamic approaches. (8 Marks)
                    </p>
                    <button
                      onClick={() => handleInstagramPurchase("Important Questions")}
                      className="btn-whatsapp py-2 px-4 text-xs font-semibold !bg-gradient-to-tr !from-pink-500 !to-orange-500 hover:scale-105 text-white"
                    >
                      <Instagram className="h-4 w-4" />
                      <span>Get 30+ Solved Questions PDF</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Free Chapter simulated reader modal */}
      <AnimatePresence>
        {selectedFreeChapter && (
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
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-slate-100 shadow-premium max-h-[85vh] overflow-y-auto space-y-6 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedFreeChapter(null)}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-600 p-2 rounded-full transition-colors"
              >
                ✕
              </button>

              <div className="flex items-center gap-3">
                <div className="bg-accent-50 text-accent-600 p-2 rounded-xl">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                    {selectedFreeChapter.title}
                  </h3>
                  <p className="text-xs font-bold text-accent-600 uppercase tracking-widest">
                    Free Study Trial Active
                  </p>
                </div>
              </div>

              {loadingDemo ? (
                <div className="py-20 text-center space-y-3">
                  <RefreshCw className="h-8 w-8 text-primary-600 animate-spin mx-auto" />
                  <p className="text-sm font-semibold text-slate-500">Preparing PDF Download Link...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed">
                    <p className="font-bold text-slate-800 text-sm">📄 Sample Chapter Study Sheet Preview:</p>
                    <p>• Introduction: Defining scope, terminology, and foundational structures.</p>
                    <p>• Core Theorem: Detail step-by-step algorithms, derivations and JNTUH exam diagram tracings.</p>
                    <p>• Practice Exercise: Verify with sample test questions and previous answers.</p>
                  </div>

                  <div className="p-4 bg-accent-50 border border-accent-100 text-xs text-accent-800 rounded-2xl flex gap-2">
                    <Info className="h-4 w-4 text-accent-600 flex-shrink-0" />
                    <div>
                      <p className="font-bold">PDF Ready to Download!</p>
                      <p className="mt-0.5">Your study companion PDF has been prepared. Click below to download standard JNTU syllabus handbook files.</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={selectedFreeChapter.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary flex-1 py-3 text-sm"
                    >
                      <FileDown className="h-4.5 w-4.5" />
                      <span>Confirm PDF Download (Free)</span>
                    </a>
                    
                    <button
                      onClick={() => {
                        setSelectedFreeChapter(null);
                        setShowPayment(true);
                      }}
                      className="btn-secondary py-3 text-sm"
                    >
                      <span>Unlock Remaining Chapters</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SubjectDetail;
