import React from 'react';
import LeadCaptureForm from './UI/LeadCaptureForm';
import { formSteps } from '../data/testimonials';
import { leadFromForm, pushLeadToCrm } from '../lib/crm';

// The "Get Started" section every button on the site scrolls to.
//
// Until 2026-12 this held two third-party embeds (a Credit Repair Cloud web-lead
// iframe and a GoHighLevel booking calendar), so leads went to those systems and
// never reached the BMB CRM. It now uses the site's own form, which posts straight
// to the Prosperity Path sub-account of the BMB CRM (see lib/crm.ts).
const LeadCaptureSection: React.FC = () => (
  <section id="get-started" className="w-full bg-gray-50 py-12 px-4 flex flex-col items-center scroll-mt-24">
    <h2 className="text-2xl md:text-3xl font-bold text-primary-700 mb-3 text-center">
      Get Started: Request Your Free Consultation
    </h2>
    <p className="text-gray-600 text-center max-w-xl mb-8">
      Answer a few quick questions and a member of our team will reach out to you.
    </p>
    <LeadCaptureForm
      steps={formSteps}
      onSubmit={(formData) => pushLeadToCrm(leadFromForm(formSteps, formData))}
    />
  </section>
);

export default LeadCaptureSection;
