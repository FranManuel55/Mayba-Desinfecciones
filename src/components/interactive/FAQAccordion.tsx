import { useState } from 'react';

interface FAQ {
  pregunta: string;
  respuesta: string;
}

interface Props {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`group rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'border-secondary-green/40 bg-white shadow-lifted'
                : 'border-neutral-light/80 bg-white hover:border-secondary-green/30 hover:shadow-soft'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
              aria-expanded={isOpen}
            >
              <span className="flex items-start gap-4">
                <span
                  className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-full grid place-items-center text-xs font-heading font-bold transition-colors ${
                    isOpen
                      ? 'bg-secondary-green text-white'
                      : 'bg-secondary-green/10 text-secondary-green group-hover:bg-secondary-green/20'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-heading font-semibold text-accent text-base md:text-lg pt-1">{faq.pregunta}</span>
              </span>
              <span
                className={`flex-shrink-0 w-9 h-9 rounded-full grid place-items-center transition-all ${
                  isOpen ? 'bg-secondary-green text-white rotate-180' : 'bg-neutral-light text-accent'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.4} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 md:px-6 pb-6 pl-[4.25rem] text-neutral leading-relaxed">{faq.respuesta}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
