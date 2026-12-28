import React from 'react';
import { Link } from 'react-router-dom';
import LegalPage from '../components/UI/LegalPage';
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../data/contact';

// Every statement on this page describes what the site and the systems behind it
// actually do. If the form, the scheduler, the email setup or the partner arrangement
// changes, update this page in the same change.
const PrivacyPolicyPage: React.FC = () => (
  <LegalPage
    title="Privacy Policy"
    effectiveDate="December 27, 2026"
    intro={
      <>
        <p>
          This policy explains what information Prosperity Path AI ("we", "us") collects through
          theprosperitypathai.com, how we use it, and who we share it with. It is written in
          plain language on purpose. If anything here is unclear, contact us using the details
          at the bottom of this page.
        </p>
      </>
    }
    sections={[
      {
        heading: 'Information you give us',
        body: (
          <>
            <p>When you fill out the form on this site, we collect:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Your name, email address and phone number</li>
              <li>Your main financial goal and the service you are interested in</li>
              <li>Your credit score range, if you choose to share it</li>
              <li>How you heard about us, if you choose to share it</li>
              <li>Your consent to be contacted</li>
            </ul>
            <p>
              When you book a free consultation through our scheduler, we collect your name,
              email address, phone number, the time you picked, and anything you write in the
              optional question on the booking form.
            </p>
            <p>
              We do not ask for your Social Security number, your date of birth, your credit
              reports, or any bank or card numbers on this website. Please do not send those
              through the form.
            </p>
          </>
        ),
      },
      {
        heading: 'Information collected automatically',
        body: (
          <>
            <p>
              When you submit the form, we also record the page you arrived on, the website
              that referred you, and any campaign tags in the link you followed (for example,
              the tags an ad or a social media post adds to a link). This tells us which of our
              posts and ads people respond to. Our system also works out your approximate
              location, such as your city and country, from the IP address your form was sent
              from.
            </p>
            <p>
              This website does not run its own analytics or advertising trackers and does not
              set its own cookies. Some content on the site is loaded from other places: fonts
              from Google, videos from YouTube, some images from Pexels, and the consultation
              scheduler from our customer-management system. Those services receive standard
              technical information, such as your IP address and browser type, when your browser
              loads their content, and YouTube may set its own cookies when a video loads. Their
              own privacy policies apply to that.
            </p>
          </>
        ),
      },
      {
        heading: 'How we use your information',
        body: (
          <ul className="list-disc pl-6 space-y-1">
            <li>To respond to your request and contact you by phone, email or text message</li>
            <li>To schedule, confirm and send reminders about your consultation</li>
            <li>To understand your situation so we can recommend next steps</li>
            <li>To keep a record of our conversations with you</li>
            <li>To see which of our posts and ads bring people to us</li>
          </ul>
        ),
      },
      {
        heading: 'Who we share it with',
        body: (
          <>
            <p>We share your information only in these situations:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Companies that run our systems.</strong> The information you submit is
                stored in our customer-management system and scheduler, and our emails and text
                messages are delivered by email and messaging providers. These companies handle
                your information on our behalf so that we can operate.
              </li>
              <li>
                <strong>Our credit restoration partner.</strong> Credit restoration is provided
                by a partner company, and Prosperity Path AI is an affiliate of that company. If
                you decide to move forward with credit restoration, we share the information
                needed to introduce you to that partner and get you started. We may be
                compensated when you enroll through us. Once you become their client, the
                partner's own privacy policy applies to the information you give them.
              </li>
              <li>
                <strong>When the law requires it.</strong> We may disclose information if we are
                required to by law or by a valid legal request.
              </li>
            </ul>
          </>
        ),
      },
      {
        heading: 'Email and text messages',
        body: (
          <>
            <p>
              By submitting the form and checking the consent box, you agree that we may contact
              you about your request by phone, email and text message at the details you gave
              us. Message and data rates may apply to text messages.
            </p>
            <p>
              Our automated emails include an unsubscribe link you can use at any time. To stop
              text messages, reply STOP or tell us, and we will stop. You can also ask us to
              stop contacting you altogether by emailing us at the address below.
            </p>
          </>
        ),
      },
      {
        heading: 'Your choices',
        body: (
          <p>
            You can ask us to show you the information we hold about you, to correct it, or to
            delete it. Email <a className="text-primary-600 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{' '}
            from the address you gave us and tell us what you would like done. We may keep
            records that we are required to keep by law.
          </p>
        ),
      },
      {
        heading: 'How we protect it',
        body: (
          <p>
            This website and the systems that store your information are reached over encrypted
            (HTTPS) connections, and access to our customer records is limited to the people who
            need it to serve you. No website or system can promise perfect security, so please
            share only what is needed.
          </p>
        ),
      },
      {
        heading: 'Children',
        body: (
          <p>
            This website and our services are for adults. We do not knowingly collect
            information from anyone under 18.
          </p>
        ),
      },
      {
        heading: 'Changes to this policy',
        body: (
          <p>
            If we change how we handle your information, we will update this page and change the
            effective date at the top.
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
            <p>
              See also our <Link className="text-primary-600 underline" to="/terms">Terms of Service</Link>.
            </p>
          </>
        ),
      },
    ]}
  />
);

export default PrivacyPolicyPage;
