"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { aboutContent } from "@/lib/content";

export default function AboutUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
            About Pratansi Classes
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Main Image with Animation */}
          <motion.div
            variants={itemVariants}
            className="h-[600px] w-full rounded-lg overflow-hidden shadow-xl"
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: 10,
                ease: "easeInOut",
              }}
              className="w-full h-full"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Students learning together"
                className="w-full h-full object-cover rounded-lg"
              />
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto"
            >
              {aboutContent.description}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg border-l-4 border-[#9E0000] dark:border-[#D4AF37] text-left mb-10"
            >
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Founder's Message
              </h3>
              <p className="text-gray-700 dark:text-gray-300 italic">
                "{aboutContent.founderMessage}"
              </p>
              <p className="text-right font-medium mt-2 text-[#9E0000] dark:text-[#D4AF37]">
                - {aboutContent.founderName}
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow transform hover:-translate-y-1 transition-transform duration-300">
                <h3 className="text-xl font-semibold text-[#9E0000] dark:text-[#D4AF37] mb-2">
                  Our Mission
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {aboutContent.mission}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow transform hover:-translate-y-1 transition-transform duration-300">
                <h3 className="text-xl font-semibold text-[#9E0000] dark:text-[#D4AF37] mb-2">
                  Our Vision
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {aboutContent.vision}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow transform hover:-translate-y-1 transition-transform duration-300">
                <h3 className="text-xl font-semibold text-[#9E0000] dark:text-[#D4AF37] mb-2">
                  Our Values
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {aboutContent.values}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
