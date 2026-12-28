import React from 'react';
import { BOOKING_URL } from '../../data/contact';

// The free-consultation scheduler, shown inline. It is a booking page in the
// "Prosperity Path" sub-account of the BMB CRM; that app allows /b/ pages to be
// framed by any site. The link underneath is the fallback if a browser blocks the frame.
const BookingEmbed: React.FC = () => (
  <div>
    <div className="rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm">
      <iframe
        src={BOOKING_URL}
        title="Book your free consultation"
        loading="lazy"
        className="w-full"
        style={{ height: 760, border: 0 }}
      />
    </div>
    <p className="mt-3 text-sm text-gray-500 text-center">
      Scheduler not loading?{' '}
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary-600 underline"
      >
        Open it in a new tab
      </a>
      .
    </p>
  </div>
);

export default BookingEmbed;
