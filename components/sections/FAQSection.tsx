import React from 'react';
import FAQItem from '@/components/features/FAQItem';
import { FAQ } from '@/types';

interface FAQSectionProps {
  faqs: FAQ[];
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  return (
    <section className="py-14 bg-background-light">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Get the Details Before You Decide
          </h2>
          <p className="text-primary-medium text-base md:text-lg">
            Find helpful answers about shipping, returns, care, and everything in between
          </p>
        </div>

        {/* FAQ List */}
        <div>
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              defaultOpen={faq.isOpen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}