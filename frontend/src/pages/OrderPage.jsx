import React from 'react';
import { useLocation } from 'react-router-dom';
import OrderSection from '../components/sections/OrderSection';

export default function OrderPage() {
  const location = useLocation();
  const preselectedInvitation = location.state?.preselectedInvitation || null;
  const preselectedPackage = location.state?.preselectedPackage || null;

  return (
    <div className="pt-24 md:pt-28 min-h-screen bg-invity-cream">
      <OrderSection
        preselectedInvitation={preselectedInvitation}
        preselectedPackage={preselectedPackage}
      />
    </div>
  );
}
