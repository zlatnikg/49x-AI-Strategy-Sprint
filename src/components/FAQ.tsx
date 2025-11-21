import React, { useRef, useEffect, useState } from "react";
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const faqContainerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Sync video container height with FAQ accordion height
  useEffect(() => {
    if (isMobile || !faqContainerRef.current || !videoContainerRef.current) return;

    const syncHeights = () => {
      if (faqContainerRef.current && videoContainerRef.current) {
        const faqHeight = faqContainerRef.current.offsetHeight;
        videoContainerRef.current.style.height = `${faqHeight}px`;
      }
    };

    // Initial sync
    syncHeights();

    // Watch for accordion changes
    const observer = new MutationObserver(syncHeights);
    if (faqContainerRef.current) {
      observer.observe(faqContainerRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });
    }

    // Also sync on window resize
    window.addEventListener('resize', syncHeights);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncHeights);
    };
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !videoRef.current) return;
      
      const {
        left,
        top,
        width,
        height
      } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      videoRef.current.style.transform = `perspective(1000px) rotateY(${x * 2.5}deg) rotateX(${-y * 2.5}deg) scale3d(1.02, 1.02, 1.02)`;
    };
    
    const handleMouseLeave = () => {
      if (!videoRef.current) return;
      videoRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }
    
    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [isMobile]);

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
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* FAQ Questions - Left Side */}
          <div className="w-full lg:w-1/2" ref={faqContainerRef}>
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
          
          {/* Video - Right Side */}
          <div className="w-full lg:w-1/2 relative mt-6 lg:mt-0 flex justify-center items-start" ref={containerRef}>
            <div ref={videoContainerRef} className="relative w-full transition-all duration-500 ease-out overflow-hidden rounded-2xl sm:rounded-3xl flex items-center justify-center">
              <video 
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-500 ease-out rounded-2xl sm:rounded-3xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <source src="https://res.cloudinary.com/dc1iuuikv/video/upload/v1763676902/WS2_bgdkrl.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

