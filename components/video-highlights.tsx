"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { videoHighlightsContent } from "@/lib/content";

export default function VideoHighlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
              {videoHighlightsContent.title}
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              {videoHighlightsContent.description}
            </p>
          </div>

          <div className="relative rounded-xl overflow-hidden shadow-xl">
            <video
              src={videoHighlightsContent.videoUrl}
              autoPlay
              loop
              muted
              className="w-full h-auto aspect-video"
              poster={videoHighlightsContent.thumbnailUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <p className="text-center mt-4 text-gray-600 dark:text-gray-400">
            {videoHighlightsContent.captionText}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
