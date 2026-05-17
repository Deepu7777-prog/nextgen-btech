import React from 'react';
import { Briefcase, ArrowUpRight, Globe, Compass, GraduationCap, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Career = () => {
  const { career } = useApp();

  const internships = career.filter(item => item.type === 'Internship');
  const resources = career.filter(item => item.type === 'Prep Site');

  const gateMilestones = [
    {
      phase: "Phase 1: Standard Mathematics (Weightage: ~15%)",
      topics: "Linear Algebra, Calculus, Probability, Discrete Mathematics (Relation, Functions, Graph Theory, Combinatorics)"
    },
    {
      phase: "Phase 2: Core Programming & Algorithms (Weightage: ~20%)",
      topics: "C Programming structures, Data Structures (Stacks, Trees, Graphs), Design & Analysis of Algorithms (Asymptotic notation, Dynamic, Greedy)"
    },
    {
      phase: "Phase 3: Hardware & Systems (Weightage: ~25%)",
      topics: "Digital Logic (K-maps, combinational circuits), Computer Organization & Architecture (Pipeline, Cache memory), Operating Systems (CPU schedules, Semaphores)"
    },
    {
      phase: "Phase 4: Theoretical & Network core (Weightage: ~25%)",
      topics: "Theory of Computation (DFA, PDA, Turing Machine), Compiler Design (Parsing tables, Code optimization), DBMS (Normalization, Transactions), Computer Networks (IP addressing, TCP congestion control)"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-primary-50 text-primary-600 font-extrabold text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-primary-100 inline-block">
          Career Resources
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Unlock Internships & GATE Goals
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Access active software engineer internship application links, recommended preparation systems, and unit roadmaps to clear your GATE examinations.
        </p>
      </div>

      {/* Grid: Internships & Prep Portals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Internship Openings */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-primary-50 text-primary-600 p-2.5 rounded-xl border border-primary-100">
              <Briefcase className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Active Internship Openings</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {internships.map((job) => (
              <a
                key={job.id}
                href={job.link}
                target="_blank"
                rel="noreferrer"
                className="bg-white border border-slate-100 hover:border-primary-200 p-5 rounded-2xl shadow-soft hover:shadow-premium transition-all duration-300 flex flex-col justify-between h-[160px] group"
              >
                <div>
                  <span className="text-xs font-bold text-slate-400">{job.company}</span>
                  <h3 className="font-extrabold text-slate-800 text-sm sm:text-base mt-1.5 group-hover:text-primary-600 transition-colors">
                    {job.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-primary-600 pt-2">
                  <span>Apply Externally</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right: Prep Portals */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-accent-50 text-accent-600 p-2.5 rounded-xl border border-accent-100">
              <Globe className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Useful Examination & Prep Sites</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {resources.map((site) => (
              <a
                key={site.id}
                href={site.link}
                target="_blank"
                rel="noreferrer"
                className="bg-white border border-slate-100 hover:border-accent-200 p-5 rounded-2xl shadow-soft hover:shadow-premium transition-all duration-300 flex flex-col justify-between h-[160px] group"
              >
                <div>
                  <span className="text-xs font-bold text-accent-500 uppercase tracking-widest">{site.company}</span>
                  <h3 className="font-extrabold text-slate-800 text-sm sm:text-base mt-1.5 group-hover:text-accent-600 transition-colors">
                    {site.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-accent-600 pt-2">
                  <span>Open Website</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* GATE Preparation Roadmap */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-premium p-6 sm:p-8 max-w-4xl mx-auto space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full filter blur-3xl opacity-40 -mr-8 -mt-8"></div>

        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 relative z-10">
          <div className="bg-orange-50 text-orange-600 p-2.5 rounded-xl">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">GATE CSE Preparation Roadmap</h2>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">Syllabus distribution and structure to score under AIR 100.</p>
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          {gateMilestones.map((milestone, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-4 hover:bg-slate-50/60 rounded-2xl border border-transparent hover:border-slate-100 transition-all"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white font-extrabold text-xs flex items-center justify-center shadow-sm mt-0.5">
                {idx + 1}
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-slate-800 text-sm sm:text-base">
                  {milestone.phase}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {milestone.topics}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
