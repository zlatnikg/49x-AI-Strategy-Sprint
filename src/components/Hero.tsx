import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [videoHeight, setVideoHeight] = useState<string | number>('auto');

  useEffect(() => {
    // Check if mobile on mount and when window resizes
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Skip effect on mobile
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

      // Apply a subtle 3D tilt without changing the base layout size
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
  
  useEffect(() => {
    // Skip parallax on mobile
    if (isMobile) return;
    
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const elements = document.querySelectorAll('.parallax');
      elements.forEach(el => {
        const element = el as HTMLElement;
        const speed = parseFloat(element.dataset.speed || '0.1');
        const yPos = -scrollY * speed;
        element.style.setProperty('--parallax-y', `${yPos}px`);
      });
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  // Capture video height when it loads to maintain it when width increases
  useEffect(() => {
    const video = videoRef.current;
    const container = videoContainerRef.current;
    if (!video || !container || isMobile) return;

    const calculateAndSetHeight = () => {
      // Get video's natural aspect ratio
      const aspectRatio = video.videoHeight / video.videoWidth;
      
      // Calculate what the height would be at 65% width (original)
      const containerWidth = container.offsetWidth;
      const originalWidth = containerWidth * 0.65;
      const originalHeight = originalWidth * aspectRatio;
      
      // Set this as the fixed height
      setVideoHeight(`${originalHeight}px`);
    };

    const handleLoadedMetadata = () => {
      calculateAndSetHeight();
    };

    if (video.readyState >= 1) {
      calculateAndSetHeight();
    } else {
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
    }

    // Also recalculate on resize
    const handleResize = () => {
      if (video.readyState >= 1) {
        calculateAndSetHeight();
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobile]);
  
  return (
    <section 
      className="overflow-hidden relative bg-cover flex items-center" 
      id="hero" 
      style={{
        backgroundImage: 'url("/Header-background.webp")',
        backgroundPosition: 'center 30%', 
        minHeight: '100vh',
        paddingTop: isMobile ? '140px' : '160px',
        paddingBottom: isMobile ? '40px' : '60px',
        paddingLeft: isMobile ? '12px' : '20px',
        paddingRight: isMobile ? '12px' : '20px'
      }}
    >
      <div className="container px-4 sm:px-6 lg:px-8 w-full" ref={containerRef}>
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-center h-full">
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div 
              className="mb-3 sm:mb-6 opacity-0 animate-fade-in inline-block" 
              style={{ animationDelay: "0.1s" }}
            >
              <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-pulse-100 dark:bg-pulse-900/30 text-pulse-600 dark:text-pulse-400 border border-pulse-200 dark:border-pulse-800">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">01</span>
                <span>Cél</span>
              </div>
            </div>
            
            <h1 
              className="section-title text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight opacity-0 animate-fade-in text-black dark:text-black" 
              style={{ animationDelay: "0.3s" }}
            >
              {t('hero.title')}
            </h1>
            
            <p 
              style={{ animationDelay: "0.5s" }} 
              className="section-subtitle mt-3 sm:mt-6 mb-4 sm:mb-8 leading-relaxed opacity-0 animate-fade-in text-gray-950 dark:text-black font-normal text-base sm:text-lg text-left"
            >
              {t('hero.description')}
            </p>
            
            <div 
              className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in" 
              style={{ animationDelay: "0.7s" }}
            >
              <a 
                href="#book-a-call" 
                className="flex items-center justify-center group w-full sm:w-auto text-center bg-[#FE5C02] hover:bg-white hover:text-[#FE5C02] text-white rounded-full cursor-pointer text-sm font-normal py-3 px-5 border border-white transition-all duration-300" 
              >
                {t('hero.cta')}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 relative mt-6 lg:mt-0 flex justify-center items-center h-full">
            <div ref={videoContainerRef} className="relative max-w-md w-full transition-all duration-500 ease-out overflow-hidden rounded-2xl sm:rounded-3xl animate-fade-in" style={{ animationDelay: "0.9s" }}>
              <video 
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                className="w-[78%] object-cover transition-transform duration-500 ease-out mx-auto rounded-2xl sm:rounded-3xl"
                style={{ transformStyle: 'preserve-3d', height: videoHeight }}
              >
                <source src="https://res.cloudinary.com/dc1iuuikv/video/upload/v1763679386/WS01_wsaiw6.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hidden lg:block absolute bottom-0 left-1/4 w-64 h-64 bg-pulse-100/30 rounded-full blur-3xl -z-10 parallax" data-speed="0.05"></div>
    </section>
  );
};

export default Hero;
