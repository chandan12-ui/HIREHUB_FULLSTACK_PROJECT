import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 relative overflow-hidden">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      
      
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-600/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="mx-auto max-w-4xl px-4 py-16 flex flex-col items-center text-center relative z-10">
        
       
        <h3 className="text-3xl font-extrabold mb-5 tracking-tight">
          <span className="text-indigo-400">Hire</span>
          <span className="text-white">Hub</span>
        </h3>

       
        <p className="text-base text-gray-400 leading-relaxed max-w-md mb-10">
          Connecting ambitious professionals with forward-thinking companies.
          Thousands of opportunities. One simple platform.
        </p>

       
        <div className="flex gap-4 mb-12">
          {[
            { icon: FaFacebookF, href: "#" },
            { icon: FaLinkedinIn, href: "#" },
            { icon: FaGithub, href: "#" },
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="h-11 w-11 rounded-xl bg-gray-800/80 border border-gray-700/50 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:border-indigo-500 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/30 transition-all duration-300"
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

       
        <div className="text-sm text-gray-600">
          © {new Date().getFullYear()} HireHub. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;