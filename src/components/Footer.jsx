import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-8 md:mb-0">
            <div className="w-8 h-8 bg-lime-500 rounded-lg flex items-center justify-center font-bold text-slate-900 text-xs">
              M
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">
              MOVISH
            </span>
          </div>

          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Movish Hospitality. All rights reserved.
          </div>

          <div className="flex space-x-8 mt-8 md:mt-0">
            <a
              href="#home"
              className="text-sm text-slate-500 hover:text-white transition-colors"
            >
              Privacy
            </a>
            <a
              href="#home"
              className="text-sm text-slate-500 hover:text-white transition-colors"
            >
              Terms
            </a>
            <a
              href="https://www.instagram.com/movish.in/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-500 hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
