import React from 'react';
import { Phone, Instagram, ShieldCheck, HeartHandshake, Compass, Send } from 'lucide-react';
import { APP_CONFIG } from '../config';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    sem: '1-1',
    message: ''
  });

  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open(APP_CONFIG.instagramUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-primary-50 text-primary-600 font-extrabold text-xs tracking-wider uppercase px-3 py-1 rounded-full border border-primary-100 inline-block">
          Contact Desk
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Reach Us Anytime for Guidance
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Need special chapter syllabus files, custom BTech minor projects, or direct exam passing strategies? Drop us a line on Instagram or send a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
        {/* Left: Contact Channels & QR */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick info card */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-soft p-6 space-y-6">
            <h2 className="text-lg font-extrabold text-slate-900">Direct Support Channels</h2>
            
            <div className="space-y-4">
              <a
                href={APP_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 bg-slate-50 hover:bg-pink-50 rounded-2xl border border-slate-200/60 hover:border-pink-200 transition-all group"
              >
                <div className="bg-gradient-to-tr from-pink-500 to-orange-500 text-white p-3 rounded-xl">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">Chat on Instagram</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Quick responses under 5 minutes</p>
                </div>
              </a>

              <a
                href={APP_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 bg-slate-50 hover:bg-pink-50 rounded-2xl border border-slate-200/60 hover:border-pink-200 transition-all group"
              >
                <div className="bg-gradient-to-tr from-pink-500 to-orange-500 text-white p-3 rounded-xl">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">Instagram Handle</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Follow @NEX_GEN_BTECH for updates</p>
                </div>
              </a>
            </div>
          </div>

          {/* Instagram QR Code card */}
          <div className="bg-gradient-to-tr from-indigo-900 to-slate-900 text-white rounded-3xl p-6 text-center space-y-4 shadow-premium">
            <h3 className="font-extrabold text-base">Follow our Instagram Community</h3>
            <p className="text-slate-300 text-xs leading-relaxed">Scan the QR code to connect and access top educational memes, syllabus cheat sheets, and updates!</p>
            <div className="bg-white p-3 rounded-2xl mx-auto max-w-[200px] aspect-square flex items-center justify-center">
              <img
                src={APP_CONFIG.instagramQr}
                alt="Instagram QR Code"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <p className="font-mono text-xs text-indigo-200 font-bold">@NEX_GEN_BTECH</p>
          </div>
        </div>

        {/* Right: Quick Direct WhatsApp Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 shadow-premium p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Direct Instagram Inquiry Form</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">Fill out your syllabus goals. Submitting will launch your Instagram instantly.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Student Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-primary-500 focus:bg-white rounded-xl px-4 py-3 text-sm transition-all focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Active Semester</label>
                <select
                  value={formData.sem}
                  onChange={(e) => setFormData({...formData, sem: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-primary-500 focus:bg-white rounded-xl px-4 py-3 text-sm transition-all focus:outline-none font-semibold text-slate-700"
                >
                  {['1-1', '1-2', '2-1', '2-2', '3-1', '3-2', '4-1', '4-2'].map(s => (
                    <option key={s} value={s}>Semester {s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Inquiry / Subject Notes request</label>
              <textarea
                rows="4"
                required
                placeholder="Mention the subjects or projects you need support for..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 focus:border-primary-500 focus:bg-white rounded-xl p-4 text-sm transition-all focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3.5 rounded-xl font-bold text-sm"
            >
              <Instagram className="h-4.5 w-4.5" />
              <span>Launch Instagram Chat</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
