import React, { useState, useEffect } from 'react';
import { clinicInfo } from '../data/clinicData';
import { broadcastRealtimeEvent } from '../utils/realtimeSync';

const DEFAULT_SERVICE = 'Dr. Ayesha Tahseen (MBBS - General Physician [9 AM - 7 PM])';

/**
 * Reusable direct patient consultation & diagnostic booking intake form.
 * Collects patient details directly without any login or registration.
 */
export default function PatientBookingForm({
  preselectedService = '',
  onCancel,
  isModal = false
}) {
  const [service, setService] = useState(preselectedService || DEFAULT_SERVICE);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Morning (9 AM - 1 PM)');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [area, setArea] = useState('ECIL South Kamala Nagar');
  const [notes, setNotes] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmittedRecord(null);
    }
  }, [preselectedService]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^0-9]/g, '').slice(-10);

    const bookingRecord = {
      bookingId: 'DJ-APT-' + Math.floor(10000 + Math.random() * 90000),
      name: cleanName,
      phone: cleanPhone,
      age: age.trim(),
      gender,
      area: area.trim() || 'ECIL South Kamala Nagar',
      service,
      date,
      timeSlot,
      notes: notes.trim() || 'None',
      createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    // Persist booking & patient contact locally for Admin Desk (no login/signup required)
    try {
      const existingBookings = JSON.parse(localStorage.getItem('drjerri_bookings') || '[]');
      localStorage.setItem('drjerri_bookings', JSON.stringify([bookingRecord, ...existingBookings]));

      const existingPatients = JSON.parse(localStorage.getItem('drjerri_users') || '[]');
      const alreadyListed = existingPatients.some(
        (u) => u.phone && u.phone.replace(/[^0-9]/g, '') === cleanPhone
      );
      if (!alreadyListed) {
        const patientEntry = {
          id: 'pat-' + Date.now(),
          name: cleanName,
          phone: cleanPhone,
          area: bookingRecord.area,
          age: bookingRecord.age,
          gender: bookingRecord.gender,
          ordersCount: 1,
          totalSpent: 0,
          joinedDate: new Date().toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })
        };
        localStorage.setItem('drjerri_users', JSON.stringify([patientEntry, ...existingPatients]));
      }
    } catch {
      // Ignore storage quota errors
    }

    broadcastRealtimeEvent('BOOKING_CREATED', bookingRecord);
    setSubmittedRecord(bookingRecord);

    const msg =
      `🏥 *NEW APPOINTMENT / CONSULTATION REQUEST*\n` +
      `*${clinicInfo.fullName}*\n` +
      `🆔 *Ref ID:* ${bookingRecord.bookingId}\n\n` +
      `👤 *Patient Name:* ${bookingRecord.name}\n` +
      `📱 *Mobile:* ${bookingRecord.phone}\n` +
      `🎂 *Age / Gender:* ${bookingRecord.age || 'N/A'} / ${bookingRecord.gender}\n` +
      `📍 *Area / Locality:* ${bookingRecord.area}\n` +
      `🩺 *Doctor / Diagnostic:* ${bookingRecord.service}\n` +
      `📅 *Preferred Date:* ${bookingRecord.date}\n` +
      `⏰ *Preferred Slot:* ${bookingRecord.timeSlot}\n` +
      `📝 *Symptoms / Notes:* ${bookingRecord.notes}\n\n` +
      `Please confirm token / test time.`;

    const url = `https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setPhone('');
    setAge('');
    setNotes('');
  };

  if (submittedRecord) {
    return (
      <div className="p-5 sm:p-6 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#00a651] border border-emerald-200 flex items-center justify-center text-2xl mx-auto">
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
            Request Submitted • {submittedRecord.bookingId}
          </span>
          <h4 className="text-lg font-black text-[#2e1a55] font-display mt-2">
            Thank you, {submittedRecord.name}!
          </h4>
          <p className="text-xs text-slate-600 mt-1">
            Your consultation / test request for <strong>{submittedRecord.service}</strong> on{' '}
            <strong>{submittedRecord.date}</strong> ({submittedRecord.timeSlot}) has been routed to our clinic WhatsApp desk.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#2e1a55] font-bold text-xs border border-purple-200 transition"
          >
            Book Another Token
          </button>
          {isModal && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 rounded-xl bg-[#00a651] hover:bg-[#00823f] text-white font-bold text-xs transition"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`${isModal ? 'p-4 sm:p-6 overflow-y-auto' : 'p-5 sm:p-6'} space-y-3.5 text-xs`}
    >
      <div>
        <label className="block font-bold text-royal-dark mb-1">
          Select Doctor or Diagnostic Test <span className="text-rose-500">*</span>
        </label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          required
          className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 sm:p-3 text-xs font-semibold text-royal-dark focus:outline-none focus:border-royal focus:bg-white"
        >
          <optgroup label="Specialist Doctors OPD (Clinic)">
            <option value="Dr. Ayesha Tahseen (MBBS - General Physician [9 AM - 7 PM])">
              Dr. Ayesha Tahseen (MBBS - General Physician [9 AM - 7 PM])
            </option>
            <option value="Dr. Supriya (MBBS, DGO - Gynecologist [1 PM - 3 PM] - Recommended: Maternity & Prenatal Checkup)">
              ⭐ Dr. Supriya (MBBS, DGO - Gynecologist [1 PM - 3 PM] - Maternity &amp; Prenatal Recommended)
            </option>
            <option value="Dr. Subash Reddy (MD - Dermatologist [6 PM - 6:30 PM])">
              Dr. Subash Reddy (MD - Dermatologist [6 PM - 6:30 PM])
            </option>
            <option value="Dr C Rama Krishna (MBBS, DCH - Pediatrician [7 PM - 9 PM])">
              Dr C Rama Krishna (MBBS, DCH - Pediatrician [7 PM - 9 PM])
            </option>
            <option value="Dr. Srilekha (MBBS - General & Mother-Child [9 PM - 10 PM])">
              Dr. Srilekha (MBBS - General &amp; Mother-Child [9 PM - 10 PM])
            </option>
          </optgroup>
          <optgroup label="Diagnostic Service (Lab Tests & Scanning)">
            <option value="Diagnostics - Complete Fever Profile">Diagnostics - Complete Fever Profile</option>
            <option value="Diagnostics - Diabetes & Blood Sugar Care">Diagnostics - Diabetes &amp; Blood Sugar Care</option>
            <option value="Diagnostics - Maternity & Prenatal Checkup & Ultrasound Scan">
              ⭐ Diagnostics - Maternity &amp; Prenatal Checkup &amp; Ultrasound Scan (Recommended)
            </option>
            <option value="Diagnostics - Executive Master Health Checkup">Diagnostics - Executive Master Health Checkup</option>
            <option value="Diagnostics - Routine Blood Tests (CBC, Thyroid, LFT, KFT)">
              Diagnostics - Routine Blood Tests (CBC, Thyroid, LFT, KFT)
            </option>
          </optgroup>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-bold text-royal-dark mb-1">
            Patient Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ramesh Reddy"
            required
            className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-royal focus:bg-white"
          />
        </div>
        <div>
          <label className="block font-bold text-royal-dark mb-1">
            Mobile Number (WhatsApp) <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
            placeholder="10-digit mobile number"
            maxLength="10"
            required
            pattern="[0-9]{10}"
            className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 font-mono focus:outline-none focus:border-royal focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-royal-dark mb-1">
            Age <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            min="0"
            max="120"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="e.g. 32"
            required
            className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-royal focus:bg-white"
          />
        </div>
        <div>
          <label className="block font-bold text-royal-dark mb-1">
            Gender <span className="text-rose-500">*</span>
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
            className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-royal focus:bg-white"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label className="block font-bold text-royal-dark mb-1">
            Locality / Area <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g. ECIL South Kamala Nagar"
            required
            className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-royal focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-bold text-royal-dark mb-1">
            Preferred Date <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-royal focus:bg-white"
          />
        </div>
        <div>
          <label className="block font-bold text-royal-dark mb-1">Preferred Time Slot</label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-royal focus:bg-white"
          >
            <option value="Morning (9 AM - 1 PM)">Morning (9 AM - 1 PM)</option>
            <option value="Afternoon (1 PM - 5 PM)">Afternoon (1 PM - 5 PM)</option>
            <option value="Evening (5 PM - 10 PM)">Evening (5 PM - 10 PM)</option>
            <option value="Walk-in / Immediate">Walk-in / Immediate</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-bold text-royal-dark mb-1">Symptoms / Reason for Visit (Optional)</label>
        <textarea
          rows="2"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Fever since 2 days, blood test enquiry, prenatal checkup..."
          className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-royal focus:bg-white"
        ></textarea>
      </div>

      <div className="bg-purple-50 rounded-2xl p-3 border border-purple-200 flex items-center gap-2.5 text-xs text-purple-950">
        <i className="fa-solid fa-bolt text-royal text-sm shrink-0"></i>
        <span>No account needed — submit your details directly to confirm your consultation or diagnostic test on WhatsApp.</span>
      </div>

      <div className="pt-1 flex gap-3">
        {isModal && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="w-1/3 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className={`${isModal && onCancel ? 'w-2/3' : 'w-full'} py-3 rounded-xl bg-[#00a651] hover:bg-[#00823f] active:scale-95 text-white font-black shadow-md shadow-[#00a651]/20 transition flex items-center justify-center gap-2`}
        >
          <i className="fa-brands fa-whatsapp text-base"></i>
          <span>Submit &amp; Confirm on WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
