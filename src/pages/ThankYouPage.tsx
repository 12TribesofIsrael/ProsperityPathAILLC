import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Section from '../components/UI/Section';
import BookingEmbed from '../components/UI/BookingEmbed';

const ThankYouPage = () => {
  return (
    <div className="pt-24 pb-16">
      <Section bgColor="bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-green-100 rounded-full">
            <Check size={32} className="text-green-600" />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Thank You for Taking the First Step!</h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Your journey to financial freedom starts here. We've received your information and will be in touch shortly.
          </p>
          
          <div className="bg-white p-8 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-4">What Happens Next?</h2>
            
            <ol className="space-y-6 text-left">
              <li className="flex">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 mr-4">
                  1
                </div>
                <div>
                  <h3 className="font-medium">Check Your Email</h3>
                  <p className="text-gray-600">
                    We've sent you a confirmation email with important details. Please check your inbox (and spam folder, just in case).
                  </p>
                </div>
              </li>
              
              <li className="flex">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 mr-4">
                  2
                </div>
                <div>
                  <h3 className="font-medium">Pick a Time for Your Free Consultation</h3>
                  <p className="text-gray-600">
                    Choose a time below and we will call you then to review your situation and build a custom plan. If you would rather not pick a time now, a member of our team will contact you within 24 hours.
                  </p>
                </div>
              </li>
              
              <li className="flex">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 mr-4">
                  3
                </div>
                <div>
                  <h3 className="font-medium">Receive Your Custom Roadmap</h3>
                  <p className="text-gray-600">
                    After your call, we'll create a personalized plan to improve your credit, access funding, and build wealth.
                  </p>
                </div>
              </li>
            </ol>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Book Your Free Consultation</h2>
            <BookingEmbed />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/" className="btn-outline flex items-center gap-2">
              Return to Homepage
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ThankYouPage;