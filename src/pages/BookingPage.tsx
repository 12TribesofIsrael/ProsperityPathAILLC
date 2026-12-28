import React, { useEffect } from 'react';
import Section from '../components/UI/Section';
import BookingEmbed from '../components/UI/BookingEmbed';

// /book — a direct link to the scheduler, for emails, ads and social posts.
const BookingPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="pt-24 pb-16">
      <Section bgColor="bg-gray-50" animation="none">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Book Your Free Consultation
          </h1>
          <p className="text-lg text-gray-600 mb-8 text-center">
            Pick a time that works for you. We will call you at the phone number you enter.
          </p>
          <BookingEmbed />
        </div>
      </Section>
    </div>
  );
};

export default BookingPage;
