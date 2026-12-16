import React from 'react';
import { clinicInfo } from '../data/clinicData';

export default function Hero({ onBookClick, onNavigate, onSearch, searchQuery }) {
  return (
    <div className="bg-gradient-to-b from-[#1f103b] via-[#2e1a55] to-[#140927] text-white py-10 md:py-16 relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#0153a2]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#00a651]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
        
        {/* Official Brand Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-purple-200 mb-4 border border-white/15 backdrop-blur-md uppercase tracking-wider">
          <img src="/drjerri-emblem.png" alt="Dr. Jerri" className="w-4 h-4 object-contain" />
          <span>DR. JERRI SPECIALITY CLINIC AND DIAGNOSTICS</span>
          <span className="w-2 h-2 rounded-full bg-[#00a651] animate-pulse"></span>
        </div>

        {/* Clean, Crisp Headline */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white max-w-3xl mx-auto leading-tight">
          DR. JERRI <br className="hidden sm:inline" />
          <span className="text-purple-200">SPECIALITY CLINIC AND DIAGNOSTICS</span>
        </h1>

        <p className="text-xs sm:text-base text-purple-100/90 max-w-xl mx-auto mt-3 leading-relaxed">
          Specialist doctor consultations daily and certified Diagnostic Services (blood tests &amp; scans) with same-day WhatsApp reports.
        </p>

        {/* 2 Active Service Cards: Clinic & Diagnostic Service Only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mt-8">
          
          <button
            onClick={() => onNavigate ? onNavigate('doctors') : onBookClick('General Consultation')}
            className="bg-white hover:bg-purple-50/80 active:scale-95 text-slate-800 p-5 rounded-2xl shadow-md transition text-left flex items-center gap-4 group border border-purple-100"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0153a2] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform">
              <i className="fa-solid fa-user-doctor"></i>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#00a651] bg-emerald-50 px-2 py-0.5 rounded-full">
                ● Active Now
              </span>
              <h4 className="font-black text-sm sm:text-base text-[#2e1a55] mt-1">Clinic &amp; Specialist Doctors</h4>
              <p className="text-[11px] text-slate-500">Consult Dr. Ayesha Tahseen &amp; 4 Specialists Daily</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate && onNavigate('diagnostics')}
            className="bg-white hover:bg-emerald-50/50 active:scale-95 text-slate-800 p-5 rounded-2xl shadow-md transition text-left flex items-center gap-4 group border border-emerald-100"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#00a651] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform">
              <i className="fa-solid fa-microscope"></i>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#00a651] bg-emerald-50 px-2 py-0.5 rounded-full">
                ● Active Now
              </span>
              <h4 className="font-black text-sm sm:text-base text-[#2e1a55] mt-1">Diagnostic Service</h4>
              <p className="text-[11px] text-slate-500">Certified Blood Tests &amp; Scans • Same-Day Reports</p>
            </div>
          </button>

        </div>

        {/* Medicines Notice */}
        <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-[11px] text-purple-200">
          <i className="fa-solid fa-pills text-amber-300"></i>
          <span>Medicines &amp; Other Services: <strong>Opening Soon</strong> (Pricing not yet set)</span>
        </div>

        {/* Clean Live Search Bar */}
        <div className="max-w-xl mx-auto mt-6">
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-3.5 text-royal text-sm"></i>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search Doctors, Diagnostics, or Symptoms..."
              className="w-full bg-white text-royal-dark rounded-2xl pl-11 pr-10 py-3 text-xs sm:text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400 font-medium placeholder-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => onSearch('')}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 text-sm"
              >
                <i className="fa-solid fa-circle-xmark"></i>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
