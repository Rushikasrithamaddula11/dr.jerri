import React from 'react';
import { clinicInfo } from '../data/clinicData';
import PatientBookingForm from './PatientBookingForm';

export default function BookingModal({ isOpen, onClose, preselectedService }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border border-purple-200 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1f103b] via-[#2e1a55] to-[#0153a2] text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-emerald-300 text-lg">
              <i className="fa-regular fa-calendar-check"></i>
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base font-display">Book Doctor / Diagnostic Test</h3>
              <p className="text-[11px] text-purple-200">{clinicInfo.name} @ ECIL South Kamala Nagar</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition"
            aria-label="Close"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Reusable Patient Intake Form */}
        <PatientBookingForm
          preselectedService={preselectedService}
          onCancel={onClose}
          isModal={true}
        />

      </div>
    </div>
  );
}
