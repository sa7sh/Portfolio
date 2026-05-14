import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-16 px-6 mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-neutral-500">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold text-black mb-2">Saish Sagvekar<span className="text-indigo-600">.</span></div>
            <p className="text-sm">&copy; 2026 All rights reserved</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2 text-sm text-center md:text-right">
            <p>Built with React, Node.js & MongoDB</p>
            <p className="text-indigo-600">Full Stack Developer with AI/ML Experience</p>
            <Link 
              to="/login" 
              className="mt-4 text-[10px] uppercase tracking-[0.2em] text-neutral-300 hover:text-indigo-600 transition-colors duration-300"
            >
              Admin Access
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
