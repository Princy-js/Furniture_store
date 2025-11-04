"use client"

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export default function FAQItem({ question, answer, defaultOpen = false }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-background-dark py-6">
      {/* Question with Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="text-base md:text-lg font-semibold text-primary pr-8">
          {question}
        </span>
        
        {/* Plus/Minus Icon */}
        <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary text-secondary rounded-sm">
          {isOpen ? (
            <Minus size={16} />
          ) : (
            <Plus size={16} />
          )}
        </div>
      </button>

      {/* Answer (shown when expanded) */}
      {isOpen && (
        <div className="mt-4 pr-12">
          <p className="text-primary-medium text-sm md:text-base leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}