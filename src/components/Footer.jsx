import React from 'react';
import { clinicInfo, doctors } from '../data/clinicData';
import BrandLogo from './BrandLogo';

export default function Footer({
  onBookClick,
  onNavigate
}) {
  const handleNav = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-royal-deep text-purple-200 text-xs py-12 md:py-16 pb-24 md:pb-16 border-t border-purple-900/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <BrandLogo
              variant="dark"
              onClick={() => handleNav('home')}
            />
            <p className="text-purple-300 text-xs leading-relaxed">
              Speciality Clinic OPD &amp; Advanced Diagnostic Service (Lab Tests &amp; Ultrasound Scans) serving ECIL and South Kamala Nagar.
            </p>
            <div className="pt-1 flex flex-col gap-1.5">
              <span className="bg-purple-900/60 text-purple-200 border border-purple-700/60 px-3 py-1 rounded-full text-[11px] font-bold w-fit">
                Healthy You Always
              </span>
              <span className="text-[11px] text-purple-300">
                Active Services: <strong className="text-white">Clinic OPD • Diagnostic Service</strong>
              </span>
            </div>
          </div>

          {/* Core Multi-Page Navigation */}
          <div className="space-y-2.5">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">Active Pages</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-white transition flex items-center gap-1.5 font-bold text-purple-200"
                >
                  <i className="fa-solid fa-hospital text-purple-400"></i> Clinic Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('doctors')}
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-user-doctor text-purple-400"></i> Specialist Doctors OPD
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('diagnostics')}
                  className="hover:text-white transition flex items-center gap-1.5 font-bold text-emerald-300"
                >
                  <i className="fa-solid fa-microscope text-emerald-400"></i> Diagnostic Service (Lab &amp; Scans)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-location-dot text-purple-400"></i> Contact &amp; Location
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('admin')}
                  className="hover:text-white transition flex items-center gap-1.5 text-purple-300 font-bold"
                >
                  <i className="fa-solid fa-shield-halved text-purple-400"></i> Staff &amp; Admin Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Specialist Doctors */}
          <div className="space-y-2.5">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">Specialist Doctors</h4>
            <ul className="space-y-1.5 text-xs">
              {doctors.map((d) => (
                <li key={d.id} className="text-purple-300">
                  <span className="font-semibold text-white">{d.name}</span> ({d.specialty})
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-2.5">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">Contact & Location</h4>
            <p className="text-xs leading-relaxed text-purple-300">
              {clinicInfo.address}
            </p>
            <p className="text-xs text-white font-bold">
              <i className="fa-solid fa-phone mr-1.5 text-purple-300"></i>
              <a href={`tel:${clinicInfo.phone}`}>{clinicInfo.phone}</a>
            </p>
            <p className="text-xs text-purple-300">
              <i className="fa-regular fa-clock mr-1.5 text-purple-400"></i> Open 7 Days • Emergency Care Active
            </p>
            <div className="pt-2">
              <button
                onClick={() => onBookClick('General Consultation')}
                className="w-full bg-royal hover:bg-royal-light text-white font-bold py-2.5 rounded-xl text-xs transition shadow border border-purple-400/30"
              >
                Book Appointment Token
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-purple-900/50 text-center text-purple-400 text-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 {clinicInfo.fullName}. All Rights Reserved.</p>
          <p className="text-purple-300">
            ECIL South Kamala Nagar, Hyderabad • Your Health Our Priority
          </p>
        </div>

      </div>
    </footer>
  );
}
