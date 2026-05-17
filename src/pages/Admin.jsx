import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { APP_CONFIG } from '../config';
import { PlusCircle, Database, Lock, ShieldCheck, FolderPlus, BookOpen, FileText, Code, CheckCircle, Trash2 } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';

const Admin = () => {
  const { 
    subjects, 
    chapters, 
    content, 
    projects, 
    addSubject, 
    addChapter, 
    addContent, 
    addProject 
  } = useApp();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Active form section tab
  const [adminTab, setAdminTab] = useState('subject');

  // Form States
  const [subForm, setSubForm] = useState({ semester: '1-1', name: '' });
  const [chForm, setChForm] = useState({ subject_id: '', title: '', file_url: 'https://example.com/notes.pdf', is_free: true, price: 0 });
  const [conForm, setConForm] = useState({ subject_id: '', type: 'topics', text: '' });
  const [projForm, setProjForm] = useState({ title: '', tech: 'Python / ML', desc: '', price: 999 });

  // Default login verification
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid admin password key.');
    }
  };

  const handleAddSubjectSubmit = async (e) => {
    e.preventDefault();
    if (!subForm.name.trim()) return;
    try {
      await addSubject(subForm.semester, subForm.name);
      setSuccessMsg(`Successfully added Subject: "${subForm.name}"`);
      setSubForm({ semester: '1-1', name: '' });
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError('Failed to add subject.');
    }
  };

  const handleAddChapterSubmit = async (e) => {
    e.preventDefault();
    if (!chForm.subject_id || !chForm.title.trim()) {
      setError('Please select a subject and enter chapter title.');
      return;
    }
    try {
      await addChapter(
        chForm.subject_id,
        chForm.title,
        chForm.file_url,
        chForm.is_free,
        chForm.price
      );
      setSuccessMsg(`Successfully added Chapter: "${chForm.title}"`);
      setChForm({ subject_id: '', title: '', file_url: 'https://example.com/notes.pdf', is_free: true, price: 0 });
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError('Failed to add chapter.');
    }
  };

  const handleAddContentSubmit = async (e) => {
    e.preventDefault();
    if (!conForm.subject_id || !conForm.text.trim()) {
      setError('Please select subject and input text content.');
      return;
    }
    try {
      await addContent(conForm.subject_id, conForm.type, conForm.text);
      setSuccessMsg(`Successfully added ${conForm.type} content!`);
      setConForm({ subject_id: '', type: 'topics', text: '' });
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError('Failed to add content.');
    }
  };

  const handleAddProjectSubmit = (e) => {
    e.preventDefault();
    if (!projForm.title.trim() || !projForm.desc.trim()) return;
    addProject(projForm.title, projForm.tech, projForm.desc, projForm.price);
    setSuccessMsg(`Successfully added Project: "${projForm.title}"`);
    setProjForm({ title: '', tech: 'Python / ML', desc: '', price: 999 });
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-slate-100 shadow-premium rounded-3xl space-y-6">
        <div className="text-center space-y-2">
          <div className="bg-primary-50 text-primary-600 p-3.5 rounded-full w-fit mx-auto border border-primary-100">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Admin Authentication</h2>
          <p className="text-xs text-slate-500">Access semester note additions & project showcases securely.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Admin Password</label>
            <input
              type="password"
              placeholder="Enter password (default: admin123)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-primary-500 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
            />
          </div>

          {error && <p className="text-xs text-red-500 font-semibold">{error}</p>}

          <button
            type="submit"
            className="w-full btn-primary py-3 rounded-xl text-sm font-bold shadow-md"
          >
            Authenticate Admin
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Info */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-premium relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800/30 rounded-full filter blur-3xl opacity-50"></div>
        <div className="space-y-2 relative z-10">
          <span className="bg-accent-500/20 text-accent-300 border border-accent-500/30 px-3 py-1 rounded-full text-xs font-bold w-fit inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Developer Mode Console</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">NextGen Admin Panel</h1>
          <p className="text-slate-400 text-xs sm:text-sm">
            {isSupabaseConfigured() 
              ? "🟢 Connected with Supabase Database (Real-time updates active)" 
              : "🟡 Running on LocalStorage Fallback (Changes persist on this browser)"}
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-accent-50 border border-accent-100 text-xs sm:text-sm font-bold text-accent-800 rounded-2xl flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-accent-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Grid: Forms & current preview list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column Forms: Toggles */}
        <div className="lg:col-span-8 space-y-8 bg-white border border-slate-100 shadow-premium p-6 sm:p-8 rounded-3xl">
          {/* Admin Tabs */}
          <div className="flex overflow-x-auto gap-2 pb-2 -mx-6 px-6 sm:mx-0 sm:px-0 scrollbar-none border-b border-slate-100">
            {[
              { id: 'subject', name: 'Add Subject', icon: <FolderPlus className="h-4.5 w-4.5" /> },
              { id: 'chapter', name: 'Add Chapter', icon: <BookOpen className="h-4.5 w-4.5" /> },
              { id: 'content', name: 'Curriculum Qs', icon: <FileText className="h-4.5 w-4.5" /> },
              { id: 'project', name: 'Add Project', icon: <Code className="h-4.5 w-4.5" /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setAdminTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                  adminTab === tab.id
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/60'
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Tab 1: Add Subject Form */}
          {adminTab === 'subject' && (
            <form onSubmit={handleAddSubjectSubmit} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-800">Add New Syllabus Subject</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Target Semester</label>
                  <select
                    value={subForm.semester}
                    onChange={(e) => setSubForm({...subForm, semester: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                  >
                    {['1-1', '1-2', '2-1', '2-2', '3-1', '3-2', '4-1', '4-2'].map(s => (
                      <option key={s} value={s}>Semester {s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Subject Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Data Communication"
                    value={subForm.name}
                    onChange={(e) => setSubForm({...subForm, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary py-3 px-6 text-sm font-bold">
                <PlusCircle className="h-4.5 w-4.5" />
                <span>Save Subject to Database</span>
              </button>
            </form>
          )}

          {/* Tab 2: Add Chapter Form */}
          {adminTab === 'chapter' && (
            <form onSubmit={handleAddChapterSubmit} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-800">Add Chapter PDF Study Materials</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Select Subject</label>
                  <select
                    required
                    value={chForm.subject_id}
                    onChange={(e) => setChForm({...chForm, subject_id: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none font-semibold text-slate-700"
                  >
                    <option value="">-- Choose Subject --</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>[Sem {s.semester}] {s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Chapter Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Unit 2: Queue operations"
                    value={chForm.title}
                    onChange={(e) => setChForm({...chForm, title: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">PDF File URL</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. https://supabase.storage/pdf"
                    value={chForm.file_url}
                    onChange={(e) => setChForm({...chForm, file_url: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Access Type</label>
                    <select
                      value={chForm.is_free ? 'true' : 'false'}
                      onChange={(e) => setChForm({...chForm, is_free: e.target.value === 'true', price: e.target.value === 'true' ? 0 : 49})}
                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none font-semibold text-slate-700"
                    >
                      <option value="true">FREE Chapter</option>
                      <option value="false">LOCKED Premium</option>
                    </select>
                  </div>

                  {!chForm.is_free && (
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Price (₹)</label>
                      <input
                        type="number"
                        min="0"
                        required
                        value={chForm.price}
                        onChange={(e) => setChForm({...chForm, price: Number(e.target.value)})}
                        className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              <button type="submit" className="btn-primary py-3 px-6 text-sm font-bold">
                <PlusCircle className="h-4.5 w-4.5" />
                <span>Save Chapter to Database</span>
              </button>
            </form>
          )}

          {/* Tab 3: Add Content Form (Topics, PYQs, Qs) */}
          {adminTab === 'content' && (
            <form onSubmit={handleAddContentSubmit} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-800">Add PYQs & Critical Long/Short Questions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Select Subject</label>
                  <select
                    required
                    value={conForm.subject_id}
                    onChange={(e) => setConForm({...conForm, subject_id: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none font-semibold text-slate-700"
                  >
                    <option value="">-- Choose Subject --</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>[Sem {s.semester}] {s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Content Type</label>
                  <select
                    value={conForm.type}
                    onChange={(e) => setConForm({...conForm, type: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none font-semibold text-slate-700"
                  >
                    <option value="topics">Important Topics</option>
                    <option value="pyq">Previous Year Questions (PYQs)</option>
                    <option value="questions">Important Solved Questions</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Content details (Markdown or Bullet points)</label>
                <textarea
                  rows="6"
                  required
                  placeholder="e.g. • Discuss normalizations with trace examples..."
                  value={conForm.text}
                  onChange={(e) => setConForm({...conForm, text: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl p-4 text-sm focus:outline-none leading-relaxed"
                ></textarea>
              </div>

              <button type="submit" className="btn-primary py-3 px-6 text-sm font-bold">
                <PlusCircle className="h-4.5 w-4.5" />
                <span>Save Curriculum to Database</span>
              </button>
            </form>
          )}

          {/* Tab 4: Add BTech Project Form */}
          {adminTab === 'project' && (
            <form onSubmit={handleAddProjectSubmit} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-800">Publish Project to Projects Showcase</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Project Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Blockchain Voting App"
                    value={projForm.title}
                    onChange={(e) => setProjForm({...projForm, title: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Tech / Domain Stack</label>
                  <select
                    value={projForm.tech}
                    onChange={(e) => setProjForm({...projForm, tech: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none font-semibold text-slate-700"
                  >
                    <option value="Python / ML">Python / ML</option>
                    <option value="Java / SQL">Java / SQL</option>
                    <option value="Web Tech (React)">Web Tech (React)</option>
                    <option value="Blockchain">Blockchain</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Checkout Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={projForm.price}
                    onChange={(e) => setProjForm({...projForm, price: Number(e.target.value)})}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Project Description</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Detail what the code outputs, presentation details and setup manuals..."
                  value={projForm.desc}
                  onChange={(e) => setProjForm({...projForm, desc: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl p-4 text-sm focus:outline-none"
                ></textarea>
              </div>

              <button type="submit" className="btn-primary py-3 px-6 text-sm font-bold">
                <PlusCircle className="h-4.5 w-4.5" />
                <span>Save Project Showcase Card</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Database Stat Counter Preview */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-100 shadow-premium p-6 rounded-3xl space-y-6">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
              <Database className="h-5 w-5 text-primary-600" />
              <span>Current Database Registry</span>
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <div className="text-2xl font-black text-slate-800">{subjects.length}</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">Subjects</div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <div className="text-2xl font-black text-slate-800">{chapters.length}</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">Chapters</div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <div className="text-2xl font-black text-slate-800">{content.length}</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">Syllabus Qs</div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <div className="text-2xl font-black text-slate-800">{projects.length}</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">Project Cards</div>
              </div>
            </div>

            {/* List scroll panel for loaded subjects */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Recently Added Subjects</h3>
              <div className="max-h-[220px] overflow-y-auto space-y-2 pr-1">
                {subjects.slice(-5).reverse().map((sub) => (
                  <div key={sub.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs flex items-center justify-between">
                    <span className="font-bold text-slate-700 truncate pr-3">{sub.name}</span>
                    <span className="bg-primary-50 text-primary-600 font-extrabold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md flex-shrink-0">
                      Sem {sub.semester}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
