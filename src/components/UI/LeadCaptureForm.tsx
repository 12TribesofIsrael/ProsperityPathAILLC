import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

interface FormStep {
  title: string;
  fields: Array<{
    name: string;
    label: string;
    type: string;
    placeholder?: string;
    options?: Array<{
      value: string;
      label: string;
    }>;
    required?: boolean;
  }>;
}

interface SubmitResult {
  ok: boolean;
  error?: string;
}

interface LeadCaptureFormProps {
  steps: FormStep[];
  /** Sends the lead. The form only moves on to /thank-you when this resolves ok. */
  onSubmit: (formData: Record<string, string>) => Promise<SubmitResult>;
}

const LeadCaptureForm: React.FC<LeadCaptureFormProps> = ({ steps, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    const value =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked ? 'yes' : ''
        : target.value;
    setFormData((prev) => ({ ...prev, [target.name]: value }));
  };

  const handleNextStep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      return;
    }

    setSubmitting(true);
    try {
      const result = await onSubmit(formData);
      if (result.ok) {
        navigate('/thank-you');
        window.scrollTo({ top: 0 });
        return;
      }
      setError(result.error || "We couldn't send your information. Please try again.");
    } catch {
      setError("We couldn't send your information. Please try again.");
    }
    setSubmitting(false);
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setError(null);
      setCurrentStep(currentStep - 1);
    }
  };

  const currentFields = steps[currentStep].fields;
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`flex items-center justify-center w-8 h-8 rounded-full ${
                index < currentStep
                  ? 'bg-green-500 text-white'
                  : index === currentStep
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {index < currentStep ? (
                <Check size={16} />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{steps[currentStep].title}</h3>
      </div>

      <form onSubmit={handleNextStep}>
        {/* Honeypot: off-screen and hidden from assistive tech. A real visitor never
            fills it; a bot that fills every input does, and the CRM drops the entry. */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
          <label htmlFor="company_website">Leave this field empty</label>
          <input
            type="text"
            id="company_website"
            name="hp"
            tabIndex={-1}
            autoComplete="off"
            value={formData.hp || ''}
            onChange={handleInputChange}
          />
        </div>

        <div className="space-y-4">
          {currentFields.map((field) =>
            field.type === 'checkbox' ? (
              <label key={field.name} htmlFor={field.name} className="flex items-start gap-3 text-sm font-medium text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  id={field.name}
                  name={field.name}
                  checked={formData[field.name] === 'yes'}
                  onChange={handleInputChange}
                  required={field.required}
                  className="mt-1 h-4 w-4 flex-shrink-0 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                />
                <span>
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </span>
              </label>
            ) : (
              <div key={field.name} className="space-y-2">
                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </label>

                {field.type === 'select' ? (
                  <select
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleInputChange}
                    required={field.required}
                    className="input"
                  >
                    <option value="">Please select...</option>
                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="input h-24"
                  />
                ) : (
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="input"
                  />
                )}
              </div>
            )
          )}
        </div>

        {error && (
          <p role="alert" className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-8 flex justify-between">
          {currentStep > 0 && (
            <button
              type="button"
              onClick={handlePrevStep}
              disabled={submitting}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50"
            >
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={submitting}
            className={`btn-primary flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed ${currentStep === 0 ? 'ml-auto' : ''}`}
          >
            {submitting ? 'Sending…' : isLastStep ? 'Submit' : 'Next'}
            {!submitting && <ArrowRight size={16} />}
          </button>
        </div>

        <p className="mt-6 text-xs text-gray-500 text-center">
          By sending this form you agree to our{' '}
          <Link to="/terms" className="underline hover:text-gray-700">Terms of Service</Link> and{' '}
          <Link to="/privacy" className="underline hover:text-gray-700">Privacy Policy</Link>.
        </p>
      </form>
    </div>
  );
};

export default LeadCaptureForm;
