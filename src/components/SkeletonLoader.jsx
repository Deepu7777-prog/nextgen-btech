import React from 'react';

export const CardSkeleton = () => (
  <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft animate-pulse">
    <div className="h-6 w-2/3 bg-slate-200 rounded-lg mb-3"></div>
    <div className="h-4 w-full bg-slate-200 rounded-md mb-2"></div>
    <div className="h-4 w-5/6 bg-slate-200 rounded-md mb-4"></div>
    <div className="flex justify-between items-center">
      <div className="h-5 w-1/4 bg-slate-200 rounded-md"></div>
      <div className="h-9 w-1/3 bg-slate-200 rounded-xl"></div>
    </div>
  </div>
);

export const SubjectSkeleton = () => (
  <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-soft animate-pulse flex items-center justify-between">
    <div className="flex items-center gap-3 w-3/4">
      <div className="h-10 w-10 bg-slate-200 rounded-lg flex-shrink-0"></div>
      <div className="w-full">
        <div className="h-5 w-1/2 bg-slate-200 rounded-md mb-2"></div>
        <div className="h-3 w-1/3 bg-slate-200 rounded-md"></div>
      </div>
    </div>
    <div className="h-5 w-5 bg-slate-200 rounded-full"></div>
  </div>
);

export const ChapterSkeleton = () => (
  <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-soft animate-pulse flex items-center justify-between mb-3">
    <div className="flex items-center gap-3 w-2/3">
      <div className="h-5 w-5 bg-slate-200 rounded-full"></div>
      <div className="h-5 w-full bg-slate-200 rounded-md"></div>
    </div>
    <div className="h-8 w-20 bg-slate-200 rounded-lg"></div>
  </div>
);
