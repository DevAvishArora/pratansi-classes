"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Play } from "lucide-react";
import { motion } from "framer-motion";
import { heroContent } from "@/lib/content";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    videoRefs.current = videoRefs.current.slice(0, heroContent.videos.length);

    videoRefs.current.forEach((video) => {
      if (video) {
        video.play().catch((error) => {
          console.error("Error playing video:", error);
        });
      }
    });

    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % heroContent.videos.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [mounted]);

  const scrollToTestimonials = () => {
    const testimonialsSection = document.getElementById("testimonials");
    if (testimonialsSection) {
      testimonialsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {mounted &&
        heroContent.videos.map((video, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentVideo === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <video
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              className="absolute top-0 left-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ))}

      {/* Video Navigation Dots */}
      <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2 ">
        {heroContent.videos.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              currentVideo === index
                ? "bg-[#D4AF37] w-8"
                : "bg-white/50 hover:bg-white/80"
            }`}
            onClick={() => setCurrentVideo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Overlay */}
      {/* <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#9E0000]/40 to-[#9E0000]/20 dark:from-[#700000]/40 dark:to-[#700000]/20"></div> */}
      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 ">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {heroContent.title}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            {heroContent.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-[#9E0000] dark:bg-[#D4AF37] hover:bg-[#D4AF37]/90 dark:hover:bg-[#D4AF37]/90 text-white px-8 py-6 text-lg relative overflow-hidden transform hover:scale-105 transition-transform">
              {heroContent.cta}
            </Button>
            <Button
              variant="outline"
              className="border-white dark:border-white text-black dark:text-white hover:bg-black/10 dark:hover:bg-white/20 px-8 py-6 text-lg flex items-center gap-2 transition-transform hover:scale-105"
              onClick={scrollToTestimonials}
            >
              <Play size={16} />
              {heroContent.watchText}
            </Button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
        >
          <ChevronDown className="text-white h-8 w-8" />
        </motion.div>
      </div>
    </section>
  );
}
