"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { coursesContent } from "@/lib/content";
import CourseDetails from "./course-details";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Courses() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState<number | null>(null);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  useEffect(() => {
    function updateItemsPerPage() {
      if (window.innerWidth >= 1024) setItemsPerPage(3);
      else if (window.innerWidth >= 768) setItemsPerPage(2);
      else setItemsPerPage(1);
    }
    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };
  const handleCourseClick = (course: any, index: number) => {
    setIsFlipped(index);

    setTimeout(() => {
      setSelectedCourse(course);
      setIsDetailsOpen(true);
      setIsFlipped(null);
    }, 800);
  };

  const visibleCourses = () => {
    const courses = coursesContent.courses;
    const startIndex = currentIndex;
    let endIndex = startIndex + itemsPerPage;
    if (endIndex > courses.length) endIndex = courses.length;
    return courses.slice(startIndex, endIndex);
  };

  const nextSlide = () => {
    const maxIndex = coursesContent.courses.length - itemsPerPage;
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section id="courses" className="py-20 bg-white dark:bg-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
            {coursesContent.title}
          </h2>
          <p className="text-lg text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            {coursesContent.description}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          <div className="overflow-hidden">
            <motion.div className="flex transition-all duration-500 ease-out gap-8">
              {coursesContent.courses.slice(0, 3).map((course, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative h-[450px] min-w-[340px] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.5rem)] perspective-1000"
                >
                  <div className="w-full h-full relative cursor-pointer transition-all duration-500 transform-style-3d">
                    <AnimatePresence>
                      {isFlipped === index ? (
                        <motion.div
                          initial={{ rotateY: 0 }}
                          animate={{ rotateY: 180 }}
                          exit={{ rotateY: 0 }}
                          transition={{ duration: 0.8 }}
                          className="absolute inset-0 backface-hidden rounded-2xl shadow-xl bg-gray-300 dark:bg-gray-800 overflow-hidden"
                        >
                          <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center">
                            <h3 className="text-xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
                              Loading details...
                            </h3>
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#9E0000] dark:border-[#D4AF37]"></div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ rotateY: 0 }}
                          animate={{ rotateY: 0 }}
                          transition={{ duration: 0.8 }}
                          className="absolute inset-0 backface-hidden rounded-2xl shadow-xl bg-gray-50 dark:bg-gray-800  overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 "
                        >
                          {/* Course Image - Semi-circle at top */}
                          <div className="relative w-full h-[180px] overflow-hidden">
                            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-[200px] h-[200px] rounded-full overflow-hidden border-4 border-[#9E0000] dark:border-[#D4AF37]">
                              <img
                                src={
                                  course.image ||
                                  "/placeholder.svg?height=300&width=300"
                                }
                                alt={course.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>

                          {/* Content Area */}
                          <div className="px-6 pt-4 pb-6 text-center">
                            <h3 className="text-xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-2">
                              {course.title}
                            </h3>
                            <div className="flex items-center justify-center mb-3">
                              <div className="flex items-center mr-4">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-5 w-5 text-gray-700 dark:text-gray-300"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                                <span className="ml-1 text-sm text-gray-700 dark:text-gray-300">
                                  {course.duration}
                                </span>
                              </div>
                              <div className="flex items-center">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-5 w-5 text-yellow-400"
                                  viewBox="0 0 20 20"
                                  fill="currentColor"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="ml-1 text-sm text-gray-700 dark:text-gray-300">
                                  {course.rating}/5
                                </span>
                              </div>
                            </div>

                            <div className="mt-2 mb-6">
                              <p className="text-gray-700 dark:text-gray-300 text-sm">
                                {course.levels}
                              </p>
                            </div>

                            <div className="flex flex-wrap justify-center gap-2 mb-6">
                              {course.highlights
                                .slice(0, 3)
                                .map((highlight, idx) => (
                                  <span
                                    key={idx}
                                    className="px-3 py-1 bg-[#D4AF37]/20 dark:bg-[#9E0000]/20 text-[#9E0000] dark:text-[#D4AF37] text-xs rounded-full"
                                  >
                                    {highlight}
                                  </span>
                                ))}
                            </div>

                            <Button
                              className="bg-[#9E0000] hover:bg-[#9E0000]/90 text-gray-300 font-medium dark:bg-[#D4AF37] dark:hover:bg-[#D4AF37]/90 px-6 py-3 text-sm relative z-10"
                              onClick={() => handleCourseClick(course, index)}
                            >
                              View Details
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* View All Courses Button */}
        <div className="mt-12 text-center">
          <Link href="/courses">
            <motion.div
              className="inline-block"
              onMouseEnter={() => setIsButtonHovered(true)}
              onMouseLeave={() => setIsButtonHovered(false)}
            >
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-[#9E0000] hover:bg-[#9E0000]/90 text-gray-300 font-medium text-lg px-8 py-6 relative z-10 dark:bg-[#D4AF37] dark:hover:bg-[#D4AF37]/90">
                  <span className="flex items-center gap-2">
                    View All Courses
                    <motion.div
                      animate={isButtonHovered ? { x: [0, 5, 0] } : {}}
                      transition={{
                        repeat: isButtonHovered ? Number.POSITIVE_INFINITY : 0,
                        duration: 1,
                      }}
                    >
                      <ExternalLink size={18} />
                    </motion.div>
                  </span>
                </Button>
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-md"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    isButtonHovered
                      ? { scale: 1.2, opacity: 0.5 }
                      : { scale: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            </motion.div>
          </Link>
        </div>
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <CourseDetails
          isOpen={isDetailsOpen}
          course={selectedCourse}
          onClose={() => {
            setIsDetailsOpen(false);
          }}
        />
      )}
    </section>
  );
}
