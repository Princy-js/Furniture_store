import { FAQ } from '@/types';

export const FAQS: FAQ[] = [
  {
    id: 'faq-001',
    question: 'Do you offer free shipping?',
    answer: 'Yes, we offer free standard shipping on all orders over $500. For orders under $500, a flat shipping fee applies based on your location.',
    isOpen: false,
  },
  {
    id: 'faq-002',
    question: 'Can I return an item if I change my mind?',
    answer: 'Absolutely! We offer a 30-day return policy on most items. The furniture must be in its original condition and packaging. Return shipping costs may apply.',
    isOpen: false,
  },
  {
    id: 'faq-003',
    question: 'Do your products require assembly?',
    answer: 'Some of our furniture pieces require minimal assembly, while others come fully assembled. Each product page clearly indicates assembly requirements and includes detailed instructions.',
    isOpen: false,
  },
  {
    id: 'faq-004',
    question: 'How do I care for my furniture?',
    answer: 'Care instructions vary by material. Generally, we recommend dusting regularly with a soft cloth, avoiding direct sunlight, and using appropriate cleaners for specific materials. Detailed care guides are included with each purchase.',
    isOpen: false,
  },
  {
    id: 'faq-005',
    question: 'Do you offer assembly services for large furniture items?',
    answer: 'Yes, for select regions and products, we offer optional assembly services at checkout. Availability and pricing may vary depending on your location and the item ordered. Check the product page or contact our support team for more details.',
    isOpen: true,
  },
];