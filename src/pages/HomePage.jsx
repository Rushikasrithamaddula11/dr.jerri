import React from 'react';
import Hero from '../components/Hero';
import DoctorsSection from '../components/DoctorsSection';
import DiagnosticsSection from '../components/DiagnosticsSection';
import PatientBookingForm from '../components/PatientBookingForm';
import ReviewsSection from '../components/ReviewsSection';
import LocationSection from '../components/LocationSection';
import FAQSection from '../components/FAQSection';

export default function HomePage({
  onBookClick,
  onDiagnosticsClick,
  onViewFlyer,
  onNavigate,
  filteredDoctors,
  searchQuery,
  setSearchQuery
}) {
  return (
    <div>
      {/* Clean Hero with Active Clinic & Diagnostic Service Cards */}
      <Hero
        onBookClick={onBookClick}
        onNavigate={onNavigate}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />

      {/* Specialist Doctors Section (Clinic) */}
      <DoctorsSection
        doctors={filteredDoctors}
        onBookClick={onBookClick}
        onViewFlyer={onViewFlyer}
      />

      {/* Diagnostic Service Section */}
      <DiagnosticsSection
        onBookDiagnostics={onDiagnosticsClick}
        onNavigate={onNavigate}
      />

      {/* Direct Consultation & Diagnostic Booking Form (No Sign-in / Register Required) */}
      <section id="direct-booking-section" className="py-10 md:py-14 bg-white border-b border-purple-100">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="bg-white rounded-3xl border border-purple-200 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-[#1f103b] via-[#2e1a55] to-[#0153a2] text-white p-5 sm:p-6">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-[11px] font-bold text-purple-200 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#00a651]"></span>
                <span>Direct Booking • No Account Needed</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight">
                Book Doctor Consultation or Diagnostic Test
              </h2>
              <p className="text-xs sm:text-sm text-purple-100 mt-1">
                Enter your patient details directly below to book your Clinic OPD token or Diagnostic lab slot.
              </p>
            </div>
            <PatientBookingForm isModal={false} />
          </div>
        </div>
      </section>

      {/* Medicines & Other Services Status Banner (Not Yet Open) */}
      <section className="py-8 bg-white border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-purple-50/60 border border-purple-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#2e1a55] text-white flex items-center justify-center text-lg shrink-0">
                <i className="fa-solid fa-pills"></i>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-black text-sm sm:text-base text-[#2e1a55] font-display">
                    Pharmacy &amp; Online Medicines
                  </h3>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                    Coming Soon
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Medicine catalog pricing is not yet finalized. Currently only <strong>Clinic OPD</strong> and <strong>Diagnostic Service</strong> are open.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection />

      {/* FAQ */}
      <FAQSection />

      {/* Location */}
      <LocationSection />

    </div>
  );
}
