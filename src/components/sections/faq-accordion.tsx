'use client';

import { MinusIcon, PlusIcon } from '@/icons/icons';
import { useState } from 'react';

// Define the FAQ item type
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FaqAccordion() {
  const [activeItem, setActiveItem] = useState<number | null>(1);

  // FAQ data
  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: 'Can I replace the sample core feature?',
      answer:
        'Yes. The template is designed so that the dashboard, auth, billing, analytics, and deployment workflow stay stable while you swap only the product-specific module.',
    },
    {
      id: 2,
      question: 'Does Stripe billing work out of the box?',
      answer:
        'The template includes Stripe Checkout, customer portal access, and webhook-based subscription syncing. You only need to add your Stripe keys and price IDs.',
    },
    {
      id: 3,
      question: 'What analytics are already included?',
      answer:
        'It comes with Vercel Web Analytics, Speed Insights, optional PostHog client tracking, and a database-backed usage event table for internal analytics.',
    },
    {
      id: 4,
      question: 'Can I deploy directly to Vercel?',
      answer:
        'Yes. The project is structured as a Next.js App Router application intended for Vercel deployment. Connect Postgres, add environment variables, and deploy.',
    },
    {
      id: 5,
      question: 'What if I do not need AI in the next product?',
      answer:
        'That is fine. The current core feature uses OpenAI as an example, but you can replace it with forms, workflow automation, scrapers, content tools, or any other application logic.',
    },
  ];

  const toggleItem = (itemId: number) => {
    setActiveItem(activeItem === itemId ? null : itemId);
  };

  return (
    <section id="faq" className="py-14 md:py-28 dark:bg-[#171f2e]">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-800 text-3xl dark:text-white/90 md:text-title-lg">
            Frequently Asked Questions
          </h2>
          <p className="max-w-md mx-auto leading-6 text-gray-500 dark:text-gray-400">
            The common setup questions for turning this repository into your
            next production SaaS.
          </p>
        </div>
        <div className="max-w-[600px] mx-auto">
          <div className="space-y-4">
            {faqItems.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isActive={activeItem === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ Item Component
function FAQItem({
  item,
  isActive,
  onToggle,
}: {
  item: FAQItem;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="pb-5 border-b border-gray-200 dark:border-gray-800">
      <button
        type="button"
        className="flex items-center justify-between w-full text-left"
        onClick={onToggle}
        aria-expanded={isActive}
      >
        <span className="text-lg font-medium text-gray-800 dark:text-white/90">
          {item.question}
        </span>
        <span className="flex-shrink-0 ml-6">
          {isActive ? <MinusIcon /> : <PlusIcon />}
        </span>
      </button>
      {isActive && (
        <div className="mt-5">
          <p className="text-base leading-7 text-gray-500 dark:text-gray-400">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}
