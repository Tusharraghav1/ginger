import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ReservationModal from '../components/reservation/ReservationModal';

const MainLayout = () => {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationInitialDish, setReservationInitialDish] = useState('');

  const openReservation = (dishName = '') => {
    setReservationInitialDish(typeof dishName === 'string' ? dishName : '');
    setReservationOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar onOpenReservation={() => openReservation()} />

      <main className="flex-grow">
        <Outlet context={{ openReservation, onSelectFood: () => {} }} />
      </main>

      <Footer onOpenReservation={() => openReservation()} />

      {/* Global Reservation Modal */}
      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        initialDish={reservationInitialDish}
      />
    </div>
  );
};

export default MainLayout;
