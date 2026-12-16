import React from 'react';
import Hero from '../components/Hero';
import DoctorsSection from '../components/DoctorsSection';
import DiagnosticsSection from '../components/DiagnosticsSection';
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
