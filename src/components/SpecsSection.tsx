import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const SpecsSection = () => {
  const { t } = useLanguage();
  return (
    <section className="w-full pt-6 sm:pt-10 pb-16 sm:pb-24 bg-white dark:bg-black transition-colors duration-300" id="specifications">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-4">
            <div className="pulse-chip">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">02</span>
              <span>{t('specs.badge')}</span>
            </div>
          </div>
        </div>
        
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-8 sm:mb-12 text-gray-900 dark:text-white pl-4 sm:pl-8">
          {t('specs.title')}
        </h2>
        
        {/* Main content with text mask image - responsive text sizing */}
        <div className="max-w-5xl pl-4 sm:pl-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display leading-tight mb-8 sm:mb-12">
            <span className="block bg-clip-text text-transparent bg-[url('/text-mask-image.jpg')] bg-cover bg-center">
              {t('specs.description')}
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
