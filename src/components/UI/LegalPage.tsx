import React, { useEffect } from 'react';

interface LegalSection {
  heading: string;
  body: React.ReactNode;
}

interface LegalPageProps {
  title: string;
  effectiveDate: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}

// Shared layout for the Privacy Policy and Terms of Service pages.
const LegalPage: React.FC<LegalPageProps> = ({ title, effectiveDate, intro, sections }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="pt-28 pb-16 bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-primary-900 mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-8">Effective {effectiveDate}</p>
        <div className="text-gray-700 leading-relaxed space-y-4 mb-10">{intro}</div>
        {sections.map((section, index) => (
          <section key={section.heading} className="mb-8">
            <h2 className="text-xl font-semibold text-primary-800 mb-3">
              {index + 1}. {section.heading}
            </h2>
            <div className="text-gray-700 leading-relaxed space-y-3">{section.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default LegalPage;
