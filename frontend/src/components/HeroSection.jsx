import React from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Briefcase, Users, Building2, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-32">
      {/* Decorative background gradients */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/60 via-white to-white -z-10" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-purple-200/50 blur-3xl -z-10" />
      <div className="pointer-events-none absolute top-32 -left-24 h-80 w-80 rounded-full bg-indigo-200/50 blur-3xl -z-10" />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-1.5 text-sm font-medium text-indigo-700 shadow-sm backdrop-blur-md transition-all hover:bg-indigo-50">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
          </span>
          #1 platform for modern talent
        </span>

        {/* Heading */}
        <h1 className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.15]">
          Find your dream job.
          <br />
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Hire the best talent.
          </span>
        </h1>

        {/* Paragraph */}
        <p className="mt-6 text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Connecting ambitious professionals with forward-thinking companies.
          Thousands of opportunities. One simple platform.
        </p>

        

        {/* Trust row */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-center gap-10 sm:gap-16 text-sm text-gray-500">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-indigo-50 to-white border border-indigo-100/50 rounded-xl shadow-sm">
              <Briefcase className="h-5 w-5 text-indigo-600" />
            </div>
            <span className="text-left"><strong className="text-gray-900 text-lg font-bold">10k+</strong><br/>open roles</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-indigo-50 to-white border border-indigo-100/50 rounded-xl shadow-sm">
              <Building2 className="h-5 w-5 text-indigo-600" />
            </div>
            <span className="text-left"><strong className="text-gray-900 text-lg font-bold">2k+</strong><br/>companies</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-indigo-50 to-white border border-indigo-100/50 rounded-xl shadow-sm">
              <Users className="h-5 w-5 text-indigo-600" />
            </div>
            <span className="text-left"><strong className="text-gray-900 text-lg font-bold">50k+</strong><br/>candidates</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;