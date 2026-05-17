import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Heart, GraduationCap, Instagram, BookOpen, Layers, Terminal } from 'lucide-react';
import { APP_CONFIG } from '../config';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-primary-500 to-secondary-500 p-2 rounded-lg text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-extrabold text-lg text-white">
                NextGen <span className="text-primary-400">BTech</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Premium notes, real-time BTech major/minor projects, and high-impact career resources tailored specifically for JNTU CSE & allied branches.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={APP_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-800 hover:bg-gradient-to-tr hover:from-pink-500 hover:to-orange-500 text-slate-400 hover:text-white rounded-xl transition-all duration-300 shadow-sm"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${APP_CONFIG.whatsappNumberRaw}`}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-800 hover:bg-[#25D366] text-slate-400 hover:text-white rounded-xl transition-all duration-300 shadow-sm"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary-400" /> Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/notes" className="hover:text-white transition-colors">Study Notes</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">Mini & Major Projects</Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">Free Crash Courses</Link>
              </li>
              <li>
                <Link to="/career" className="hover:text-white transition-colors">Career Roadmaps</Link>
              </li>
            </ul>
          </div>

          {/* Contact Support */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <Layers className="h-4 w-4 text-secondary-400" /> Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link>
              </li>
              <li>
                <a href={APP_CONFIG.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Get Instagram Support</a>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* trust tag */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-accent-400" /> Student First
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Pass your engineering exams with confidence! Access free first chapters, verified high-quality syllabus materials, and instant support.
            </p>
            <div className="p-4 bg-slate-800/50 border border-slate-800 rounded-2xl flex items-center gap-3">
              <div className="bg-gradient-to-tr from-pink-500 to-orange-500 p-2 rounded-xl text-white">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Response time</p>
                <p className="text-sm font-bold text-white">Under 5 Mins on Insta</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-slate-800 text-center md:flex md:justify-between md:items-center text-xs">
          <p>© {currentYear} NextGen BTech. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center justify-center gap-1">
            Built with <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" /> for JNTU BTech Students
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
