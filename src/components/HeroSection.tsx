import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import loaderVideo from "@/videos/burger.mp4";
import heroVideo from "@/videos/hero.mp4";
import logo from "@/components/images/logo.png";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const loaderTimeoutRef = useRef<number | null>(null);
  const loaderExitTimeoutRef = useRef<number | null>(null);
  const [showMobileLoader, setShowMobileLoader] = useState(false);
  const [loaderExiting, setLoaderExiting] = useState(false);
  const [zoomProgress, setZoomProgress] = useState(0);

  const closeLoader = () => {
    if (loaderExitTimeoutRef.current !== null) return;

    setLoaderExiting(true);
    loaderExitTimeoutRef.current = window.setTimeout(() => {
      setShowMobileLoader(false);
      setLoaderExiting(false);
      loaderExitTimeoutRef.current = null;
    }, 900);
  };

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (!isMobile) return;

    setShowMobileLoader(true);
    loaderTimeoutRef.current = window.setTimeout(() => {
      closeLoader();
    }, 5000);

    return () => {
      if (loaderTimeoutRef.current !== null) {
        window.clearTimeout(loaderTimeoutRef.current);
      }
      if (loaderExitTimeoutRef.current !== null) {
        window.clearTimeout(loaderExitTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!showMobileLoader) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [showMobileLoader]);

  useEffect(() => {
    const updateZoom = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const sectionHeight = rect.height || 1;
      const progress = (window.scrollY - sectionTop) / sectionHeight;
      const clampedProgress = Math.max(0, Math.min(progress, 1));

      setZoomProgress(clampedProgress);
    };

    updateZoom();
    window.addEventListener("scroll", updateZoom, { passive: true });
    window.addEventListener("resize", updateZoom);

    return () => {
      window.removeEventListener("scroll", updateZoom);
      window.removeEventListener("resize", updateZoom);
    };
  }, []);

  useEffect(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl) return;

    const clipStart = 33.5;
    const clipEnd = 42;

    const jumpToClipStart = () => {
      if (videoEl.readyState === 0) return;
      if (videoEl.currentTime < clipStart || videoEl.currentTime > clipEnd) {
        videoEl.currentTime = clipStart;
      }
    };

    const enforceClipLoop = () => {
      if (videoEl.currentTime >= clipEnd) {
        videoEl.currentTime = clipStart;
        void videoEl.play();
      }
    };

    videoEl.addEventListener("loadedmetadata", jumpToClipStart);
    videoEl.addEventListener("timeupdate", enforceClipLoop);

    jumpToClipStart();

    return () => {
      videoEl.removeEventListener("loadedmetadata", jumpToClipStart);
      videoEl.removeEventListener("timeupdate", enforceClipLoop);
    };
  }, []);

  const backgroundScale = 1 + zoomProgress * 0.2;

  return (
    <>
      {showMobileLoader && (
        <div
          className={`fixed inset-0 z-[100] bg-black md:hidden overflow-hidden transition-opacity duration-900 ease-out ${
            loaderExiting ? "opacity-0" : "opacity-100"
          }`}
        >
          <video
            autoPlay
            muted
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              loaderExiting ? "scale-105" : "scale-100"
            }`}
            onEnded={closeLoader}
            onError={closeLoader}
          >
            <source src={loaderVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
          <img
            src={logo}
            alt="MJ's Burgers logo"
            className={`absolute z-10 w-44 sm:w-52 transform-gpu will-change-transform transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              loaderExiting
                ? "left-3 top-3 w-28 sm:w-36 translate-x-0 translate-y-0 opacity-95"
                : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-100"
            }`}
          />
        </div>
      )}

      <section
        id="home"
        ref={sectionRef}
        className="relative h-screen min-h-[560px] md:min-h-[600px] flex items-center justify-center overflow-hidden pt-16 md:pt-20"
      >
        {/* Background video */}
        <video
          ref={heroVideoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: `scale(${backgroundScale})`, transformOrigin: "center center", willChange: "transform" }}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-foreground/60" />

        {/* Checker accent at bottom */}
        <div className="absolute bottom-0 left-0 right-0 checker-divider" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <img
            src={logo}
            alt="MJ's Burgers"
            className="mx-auto w-52 sm:w-64 md:w-80 animate-fade-up"
          />
          <div className="animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button variant="hero" size="lg" asChild>
              <a href="#order">Order Now</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
