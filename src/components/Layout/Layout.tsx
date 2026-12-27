import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import LeadCaptureSection from '../LeadCaptureSection';

interface LayoutProps {
  children: React.ReactNode;
}

// Pages that must not repeat the lead form at the bottom: /opt-in already is the
// form, and /thank-you is what a visitor sees right after sending it.
const PAGES_WITHOUT_LEAD_FORM = ['/opt-in', '/thank-you'];

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const showLeadForm = !PAGES_WITHOUT_LEAD_FORM.includes(pathname);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      {showLeadForm && <LeadCaptureSection />}
      <Footer />
    </div>
  );
};

export default Layout;
