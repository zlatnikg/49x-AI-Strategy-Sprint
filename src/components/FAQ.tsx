import React, { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  const faqs = [
    {
      question: t('faq.question1'),
      answer: t('faq.answer1'),
    },
    {
      question: t('faq.question2'),
      answer: t('faq.answer2'),
    },
    {
      question: t('faq.question3'),
      answer: t('faq.answer3'),
    },
    {
      question: t('faq.question4'),
      answer: t('faq.answer4'),
    },
    {
      question: t('faq.question5'),
      answer: t('faq.answer5'),
    },
    {
      question: t('faq.question6'),
      answer: t('faq.answer6'),
    },
    {
      question: t('faq.question7'),
      answer: t('faq.answer7'),
    },
  ];

  return (
    <section className="py-12 bg-white dark:bg-black relative transition-colors duration-300" id="faq" ref={sectionRef}>
      <div className="section-container opacity-0 animate-on-scroll">
        <div className="flex items-center gap-4 mb-6">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">05</span>
            <span>{t('faq.badge')}</span>
          </div>
        </div>
        
        <h2 className="text-5xl font-display font-bold mb-12 text-left text-gray-900 dark:text-white">{t('faq.title')}</h2>
        
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-0 border border-gray-200 dark:border-gray-800 rounded-xl px-6 py-2 bg-white dark:bg-black transition-colors duration-300 hover:bg-gray-50 dark:hover:bg-black hover:border-pulse-300 dark:hover:border-pulse-700"
              >
                <AccordionTrigger className="text-left text-lg sm:text-xl font-semibold text-gray-900 dark:text-white hover:no-underline py-4 [&>svg]:text-pulse-500 dark:[&>svg]:text-pulse-400">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 dark:text-gray-300 pb-4 pt-0 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

