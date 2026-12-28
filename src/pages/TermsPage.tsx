import React from 'react';
import { Link } from 'react-router-dom';
import LegalPage from '../components/UI/LegalPage';
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../data/contact';

// Keep this page in step with the site: no guarantee language anywhere (Tommy's rule,
// 2026-12-27), credit restoration is provided by a partner, Prosperity Path AI is its
// affiliate. Fees are quoted from the FAQ on the home page, not restated here.
const TermsPage: React.FC = () => (
  <LegalPage
    title="Terms of Service"
    effectiveDate="December 27, 2026"
    intro={
      <p>
        These terms cover your use of theprosperitypathai.com, the website of Prosperity Path AI
        ("we", "us"). By using this website or sending us your information through it, you agree
        to these terms. If you do not agree, please do not use the website.
      </p>
    }
    sections={[
      {
        heading: 'What this website is',
        body: (
          <p>
            This website describes our credit consulting, business and personal funding, and
            related services, and lets you request a free consultation. Sending us the form or
            booking a call does not make you a client and does not commit you to buy anything.
          </p>
        ),
      },
      {
        heading: 'Information only, not professional advice',
        body: (
          <p>
            The content on this website is general information. It is not legal, tax, accounting
            or investment advice, and it is not a substitute for advice from a licensed
            professional who knows your situation. You are responsible for your own financial
            decisions.
          </p>
        ),
      },
      {
        heading: 'No guarantee of results',
        body: (
          <p>
            We do not guarantee any result. We do not promise a particular credit score, the
            removal of any item from a credit report, approval for any loan or line of credit,
            or any amount of funding. Results depend on your own credit history, income,
            actions, and on the decisions of lenders and credit bureaus, which we do not
            control. Client stories and figures on this website show what some clients have
            experienced and are not typical or promised results.
          </p>
        ),
      },
      {
        heading: 'Credit restoration is provided by a partner',
        body: (
          <p>
            Credit restoration services are provided by a partner company, not by Prosperity
            Path AI. We are an affiliate of that company and may be compensated when you enroll
            through us. If you choose to enroll, your agreement for those services is with the
            partner company, under its own terms, and it is responsible for the services it
            provides. We remain available to you as a point of contact.
          </p>
        ),
      },
      {
        heading: 'Services and fees',
        body: (
          <p>
            The fees described on this website are a general summary. Before you pay for any
            service, we will tell you what it includes and what it costs. If you sign an
            agreement for a service and it differs from this website, the agreement controls.
          </p>
        ),
      },
      {
        heading: 'Contacting you',
        body: (
          <p>
            When you send us your information and check the consent box, you agree that we may
            contact you about your request by phone, email and text message. You can ask us to
            stop at any time. Our{' '}
            <Link className="text-primary-600 underline" to="/privacy">Privacy Policy</Link>{' '}
            explains how we handle your information.
          </p>
        ),
      },
      {
        heading: 'Accurate information',
        body: (
          <p>
            Please give us accurate information about yourself, and only submit information that
            is yours to share.
          </p>
        ),
      },
      {
        heading: 'Website content and links',
        body: (
          <p>
            The text, logo and design of this website belong to Prosperity Path AI and may not
            be copied for commercial use without our permission. This website links to and
            embeds content from other websites, such as YouTube and our social media pages. We
            are not responsible for the content or practices of websites we do not operate.
          </p>
        ),
      },
      {
        heading: 'Use at your own risk',
        body: (
          <p>
            We work to keep this website accurate and available, but it is provided as it is,
            without promises that it will always be available or free of errors.
          </p>
        ),
      },
      {
        heading: 'Changes to these terms',
        body: (
          <p>
            We may update these terms. When we do, we will change the effective date at the top
            of this page. Using the website after a change means you accept the updated terms.
          </p>
        ),
      },
      {
        heading: 'Contact us',
        body: (
          <>
            <p>Prosperity Path AI</p>
            <p>{CONTACT_ADDRESS}</p>
            <p>
              Email: <a className="text-primary-600 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <br />
              Phone: {CONTACT_PHONE}
            </p>
          </>
        ),
      },
    ]}
  />
);

export default TermsPage;
