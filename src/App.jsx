import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import BookingModal from './components/BookingModal';
import FlyerModal from './components/FlyerModal';

// Dedicated Separate Pages (Active: Clinic & Diagnostic Service)
import HomePage from './pages/HomePage';
import DoctorsPage from './pages/DoctorsPage';
import DiagnosticsPage from './pages/DiagnosticsPage';
import ContactPage from './pages/ContactPage';
import AdminPortalPage from './pages/AdminPortalPage';

import { doctors, clinicalServices } from './data/clinicData';

export default function App() {
  // Page routing helper: only 'home' | 'doctors' | 'diagnostics' | 'contact' | 'admin' are active
  const getPageFromHash = () => {
    const hash = window.location.hash.replace('#/', '').replace('#', '').trim().toLowerCase();
    if (['doctors'].includes(hash)) return 'doctors';
    if (['diagnostics', 'scans'].includes(hash)) return 'diagnostics';
    if (['contact', 'location'].includes(hash)) return 'contact';
    if (['admin', 'dashboard', 'portal'].includes(hash)) return 'admin';
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  // Listen to hash changes (back/forward browser buttons)
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page) => {
    const allowedPages = ['home', 'doctors', 'diagnostics', 'contact', 'admin'];
    const targetPage = allowedPages.includes(page) ? page : 'home';
    setCurrentPage(targetPage);
    window.location.hash = targetPage === 'home' ? '' : `#/${targetPage}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Custom Medicines State (added via Admin Portal)
  const [customMedicines, setCustomMedicines] = useState(() => {
    try {
      const saved = localStorage.getItem('drjerri_custom_medicines');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleAddMedicine = (newMed) => {
    setCustomMedicines((prev) => {
      const updated = [newMed, ...prev];
      try {
        localStorage.setItem('drjerri_custom_medicines', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const handleDeleteMedicine = (medId) => {
    setCustomMedicines((prev) => {
      const updated = prev.filter((m) => m.id !== medId);
      try {
        localStorage.setItem('drjerri_custom_medicines', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const handleToggleMedicineStock = (medId) => {
    setCustomMedicines((prev) => {
      const updated = prev.map((m) =>
        m.id === medId ? { ...m, inStock: m.inStock === false ? true : false } : m
      );
      try {
        localStorage.setItem('drjerri_custom_medicines', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const allMedicines = useMemo(() => {
    return [...customMedicines, ...medicinesList];
  }, [customMedicines]);

  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  
  const [pharmacyModalOpen, setPharmacyModalOpen] = useState(false);

  const [flyerModalOpen, setFlyerModalOpen] = useState(false);
  const [flyerData, setFlyerData] = useState(null);

  const [serviceDetailModalOpen, setServiceDetailModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');

  // Shopping Cart State
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('drjerri_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  // Realtime Logistics Tracker State
  const [trackerModalOpen, setTrackerModalOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState(() => {
    try {
      const orders = JSON.parse(localStorage.getItem('drjerri_orders') || '[]');
      return orders.length > 0 ? orders[0] : null;
    } catch {
      return null;
    }
  });

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('drjerri_cart', JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart]);

  // Cart actions
  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, qty: newQty } : item))
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Order Success -> Sets order and redirects to live logistics tracking
  const handleOrderSuccess = (newOrder) => {
    setActiveOrder(newOrder);
    setCart([]);
    setCartDrawerOpen(false);
    handleNavigate('logistics');
  };

  // Booking action handler
  const handleOpenBooking = (serviceName = 'General Consultation') => {
    setPreselectedService(serviceName);
    setBookingModalOpen(true);
  };

  // Diagnostics booking
  const handleOpenDiagnostics = (pkgName = 'Diagnostics / Lab Test') => {
    setPreselectedService(pkgName);
    setBookingModalOpen(true);
  };

  // Pharmacy order handler
  const handleOpenPharmacy = () => {
    setPharmacyModalOpen(true);
  };

  // Flyer preview handler
  const handleViewFlyer = (image, title) => {
    setFlyerData({ image, title });
    setFlyerModalOpen(true);
  };

  // Service details handler
  const handleSelectService = (service) => {
    setSelectedService(service);
    setServiceDetailModalOpen(true);
  };

  // Smooth scroll to doctor
  const handleScrollToDoctor = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ring-4', 'ring-purple-500');
      setTimeout(() => el.classList.remove('ring-4', 'ring-purple-500'), 2500);
    }
  };

  // Filtered lists based on search query
  const filteredDoctors = useMemo(() => {
    if (!searchQuery.trim()) return doctors;
    const q = searchQuery.toLowerCase().trim();
    return doctors.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.keywords.toLowerCase().includes(q) ||
        d.treatments.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return clinicalServices;
    const q = searchQuery.toLowerCase().trim();
    return clinicalServices.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.keywords.toLowerCase().includes(q) ||
        s.highlights.some((h) => h.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden text-slate-800 flex flex-col justify-between">
      
      {/* Universal Top Header */}
      <Header
        activePage={currentPage}
        onNavigate={handleNavigate}
        onBookClick={handleOpenBooking}
      />

      {/* Dynamic Dedicated Separate Pages (Only Clinic & Diagnostic Service Active) */}
      <main className="flex-1">
        {/* PAGE 1: CLINIC HOME */}
        {currentPage === 'home' && (
          <HomePage
            onBookClick={handleOpenBooking}
            onDiagnosticsClick={handleOpenDiagnostics}
            onViewFlyer={handleViewFlyer}
            onNavigate={handleNavigate}
            filteredDoctors={filteredDoctors}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onScrollToDoctor={handleScrollToDoctor}
          />
        )}

        {/* PAGE 2: SPECIALIST DOCTORS OPD (CLINIC) */}
        {currentPage === 'doctors' && (
          <DoctorsPage
            onBookClick={handleOpenBooking}
            onViewFlyer={handleViewFlyer}
            onNavigate={handleNavigate}
          />
        )}

        {/* PAGE 3: DIAGNOSTIC SERVICE & SCANS */}
        {currentPage === 'diagnostics' && (
          <DiagnosticsPage
            onBookDiagnostics={handleOpenDiagnostics}
            onNavigate={handleNavigate}
          />
        )}

        {/* PAGE 4: CONTACT & MAP (CLINIC) */}
        {currentPage === 'contact' && (
          <ContactPage
            onBookClick={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {/* PAGE 5: DEDICATED STAFF & ADMIN PORTAL */}
        {currentPage === 'admin' && (
          <AdminPortalPage
            onNavigate={handleNavigate}
            customMedicines={customMedicines}
            onAddMedicine={handleAddMedicine}
            onDeleteMedicine={handleDeleteMedicine}
            onToggleMedicineStock={handleToggleMedicineStock}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer
        onBookClick={handleOpenBooking}
        onNavigate={handleNavigate}
      />

      {/* Universal Mobile Bottom Bar */}
      <MobileBottomBar
        activePage={currentPage}
        onNavigate={handleNavigate}
        onBookClick={handleOpenBooking}
      />

      {/* Doctor & Diagnostics Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedService={preselectedService}
      />

      {/* Doctor Flyer Preview Modal */}
      <FlyerModal
        isOpen={flyerModalOpen}
        onClose={() => setFlyerModalOpen(false)}
        flyerData={flyerData}
      />

    </div>
  );
}
