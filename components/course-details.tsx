"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Award, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mentorsContent } from "@/lib/content";

interface CourseDetailsProps {
  isOpen: boolean;
  course: any;
  onClose: () => void;
}

export default function CourseDetails({
  isOpen,
  course,
  onClose,
}: CourseDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Find a mentor that matches the course subject
  const findCourseMentor = () => {
    const mentorMap: Record<string, any> = {
      "Spoken English": mentorsContent.mentors.find((m) =>
        m.role.includes("English")
      ),
      "Java Programming": mentorsContent.mentors.find((m) =>
        m.role.includes("Java")
      ),
      "MERN Stack": mentorsContent.mentors.find((m) =>
        m.role.includes("Full Stack")
      ),
      "Frontend Development": mentorsContent.mentors.find((m) =>
        m.role.includes("Frontend")
      ),
      "Backend APIs": mentorsContent.mentors.find((m) =>
        m.role.includes("Full Stack")
      ),
      "SQL & Databases": mentorsContent.mentors.find((m) =>
        m.role.includes("Java")
      ),
    };

    return mentorMap[course.title] || mentorsContent.mentors[0];
  };

  const courseMentor = findCourseMentor();

  useEffect(() => {
    setMounted(true);
    // Prevent body scrolling when modal is open
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="relative w-full h-full bg-gray-900 overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="fixed top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 z-10"
              aria-label="Close details"
            >
              <X size={24} />
            </button>

            <div className="min-h-screen flex flex-col">
              {/* Hero section */}
              <div className="relative h-[50vh] w-full">
                <div className="absolute inset-0">
                  <img
                    src={
                      course.image || "/placeholder.svg?height=600&width=1200"
                    }
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-transparent" />
                </div>
                <div className="relative h-full flex flex-col justify-center items-center text-center text-white p-8">
                  <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-6xl font-bold mb-4"
                  >
                    {course.title}
                  </motion.h1>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center justify-center mb-4"
                  >
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(course.rating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-2 text-xl">{course.rating}/5</span>
                    </div>
                  </motion.div>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-xl max-w-3xl"
                  >
                    {course.levels}
                  </motion.p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="bg-gray-100 dark:bg-gray-800 border-b dark:border-gray-700">
                <div className="container mx-auto px-4">
                  <div className="flex overflow-x-auto">
                    <button
                      onClick={() => setActiveTab("overview")}
                      className={`px-6 py-4 font-medium text-sm transition-colors ${
                        activeTab === "overview"
                          ? "text-[#9E0000] dark:text-[#D4AF37]  border-b-2 border-[#9E0000] dark:border-[#D4AF37]"
                          : "text-gray-500 hover:text-gray-500"
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab("curriculum")}
                      className={`px-6 py-4 font-medium text-sm transition-colors ${
                        activeTab === "curriculum"
                          ? "text-[#9E0000] dark:text-[#D4AF37]  border-b-2 border-[#9E0000] dark:border-[#D4AF37]"
                          : "text-gray-500 hover:text-gray-500"
                      }`}
                    >
                      Curriculum
                    </button>
                    <button
                      onClick={() => setActiveTab("mentor")}
                      className={`px-6 py-4 font-medium text-sm transition-colors ${
                        activeTab === "mentor"
                          ? "text-[#9E0000] dark:text-[#D4AF37]  border-b-2 border-[#9E0000] dark:border-[#D4AF37]"
                          : "text-gray-500 hover:text-gray-500"
                      }`}
                    >
                      Mentor
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-grow bg-white dark:bg-gray-900 p-8">
                <div className="max-w-6xl mx-auto">
                  {activeTab === "overview" && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                      {/* Main content */}
                      <div className="lg:col-span-2 space-y-8">
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          <h2 className="text-2xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
                            Course Overview
                          </h2>
                          <p className="text-gray-500 text-lg leading-relaxed">
                            {course.detailedDescription}
                          </p>
                        </motion.div>

                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.8 }}
                        >
                          <h2 className="text-2xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
                            Key Highlights
                          </h2>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {course.highlights.map(
                              (highlight: string, idx: number) => (
                                <div
                                  key={idx}
                                  className="flex items-center p-4 rounded-md bg-gray-200 dark:bg-gray-800"
                                >
                                  <Award className="w-5 h-5 text-[#9E0000] dark:text-[#D4AF37] mr-3" />
                                  <span className="text-gray-500">
                                    {highlight}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </motion.div>
                      </div>

                      {/* Sidebar */}
                      <div className="lg:col-span-1">
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.5 }}
                          className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 sticky top-8"
                        >
                          <div className="space-y-6">
                            <div>
                              <h3 className="text-xl font-bold text-gray-700 mb-2">
                                Course Details
                              </h3>
                            </div>

                            <div className="flex items-center">
                              <Clock className="w-5 h-5 text-[#9E0000] dark:text-[#D4AF37] mr-3" />
                              <div>
                                <h4 className="font-medium text-gray-700 dark:text-white">
                                  Duration
                                </h4>
                                <p className="text-gray-500">
                                  {course.duration}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <DollarSign className="w-5 h-5 text-[#9E0000] dark:text-[#D4AF37] mr-3" />
                              <div>
                                <h4 className="font-medium text-gray-700 dark:text-white">
                                  Course Fee
                                </h4>
                                <p className="text-gray-500">{course.fee}</p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium text-gray-700 dark:text-white mb-2">
                                Batch Timings
                              </h4>
                              <div className="space-y-2">
                                {course.batchTimings.map(
                                  (timing: string, idx: number) => (
                                    <div
                                      key={idx}
                                      className="flex items-center p-3 rounded-md bg-gray-200 dark:bg-gray-700"
                                    >
                                      <Calendar className="w-4 h-4 text-[#9E0000] dark:text-[#D4AF37] mr-2" />
                                      <span className="text-gray-500">
                                        {timing}
                                      </span>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>

                            <Button className="w-full py-6 bg-[#9E0000] hover:bg-[#9E0000]/90 dark:bg-[#D4AF37] dark:hover:bg-[#D4AF37]/90 text-white text-lg font-medium">
                              Enroll Now
                            </Button>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  )}

                  {activeTab === "curriculum" && (
                    <div className="space-y-8">
                      <h2 className="text-2xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-6">
                        Course Curriculum
                      </h2>
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
                        <ul className="space-y-6">
                          {course.curriculum.map(
                            (item: string, idx: number) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * idx }}
                                className="flex items-start border-b dark:border-gray-700 pb-6 last:border-0 last:pb-0"
                              >
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#9E0000]/20 dark:bg-[#D4AF37]/20 flex items-center justify-center mr-4 mt-1">
                                  <span className="text-[#9E0000] dark:text-[#D4AF37] font-bold">
                                    {idx + 1}
                                  </span>
                                </div>
                                <div>
                                  <h3 className="text-lg font-medium text-gray-500 mb-2">
                                    {item.split(":")[0]}:
                                  </h3>
                                  <p className="text-gray-400">
                                    {item.split(":")[1]}
                                  </p>
                                </div>
                              </motion.li>
                            )
                          )}
                        </ul>
                      </div>

                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-gray-500 mb-4">
                          Learning Outcomes
                        </h3>
                        <ul className="space-y-3">
                          <li className="flex items-start">
                            <span className="text-[#9E0000] dark:text-[#D4AF37] mr-2 mt-1">•</span>
                            <span className="text-gray-500">
                              Gain practical skills that are directly applicable
                              in the industry
                            </span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-[#9E0000] dark:text-[#D4AF37] mr-2 mt-1">•</span>
                            <span className="text-gray-500">
                              Build a portfolio of projects to showcase to
                              potential employers
                            </span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-[#9E0000] dark:text-[#D4AF37] mr-2 mt-1">•</span>
                            <span className="text-gray-500">
                              Receive a certificate upon successful completion
                              of the course
                            </span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-[#9E0000] dark:text-[#D4AF37] mr-2 mt-1">•</span>
                            <span className="text-gray-500">
                              Get placement assistance and career guidance
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeTab === "mentor" && (
                    <div className="space-y-8">
                      <h2 className="text-2xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-6">
                        Meet Your Mentor
                      </h2>

                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                        <div className="md:flex">
                          <div className="md:w-1/3">
                            <div className="h-full flex items-center justify-center p-8 bg-gray-200 dark:bg-gray-700">
                              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#9E0000] dark:border-[#D4AF37]">
                                <img
                                  src={courseMentor.image || "/placeholder.svg"}
                                  alt={courseMentor.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="md:w-2/3 p-8">
                            <h3 className="text-2xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-2">
                              {courseMentor.name}
                            </h3>
                            <p className="text-xl text-gray-500 dark:text:white mb-4">
                              {courseMentor.role}
                            </p>

                            <p className="text-gray-400 mb-6">
                              {courseMentor.bio}
                            </p>

                            <div className="space-y-4">
                              <h4 className="text-lg font-medium text-gray-500 dark:text:white">
                                Expertise
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-[#9E0000]/20 text-[#9E0000] dark:text-[#D4AF37] rounded-full text-sm">
                                  {course.title}
                                </span>
                                <span className="px-3 py-1 bg-[#9E0000]/20 text-[#9E0000] dark:text-[#D4AF37] rounded-full text-sm">
                                  Industry Experience
                                </span>
                                <span className="px-3 py-1 bg-[#9E0000]/20 text-[#9E0000] dark:text-[#D4AF37] rounded-full text-sm">
                                  Personalized Mentoring
                                </span>
                              </div>
                            </div>

                            <div className="mt-8">
                              <h4 className="text-lg font-medium text-gray-500 dark:text:white mb-4">
                                Teaching Philosophy
                              </h4>
                              <blockquote className="border-l-4 border-[#9E0000] dark:border-[#D4AF37] pl-4 italic text-gray-400">
                                "I believe in teaching through practical
                                examples and real-world applications. My goal is
                                to ensure every student not only understands the
                                concepts but can apply them confidently in their
                                careers."
                              </blockquote>
                            </div>
                          </div>
                        </div>

                        <div className="p-8 border-t dark:border-gray-700">
                          <h4 className="text-lg font-medium text-gray-500 dark:text:white mb-4">
                            Mentor's Message to Students
                          </h4>
                          <p className="text-gray-400">
                            Whether you're just starting out or looking to
                            advance your skills, this course is designed to meet
                            you where you are. I'm committed to providing
                            personalized guidance and ensuring you gain the
                            practical knowledge needed to succeed in today's
                            competitive job market.
                          </p>

                          <div className="mt-6 flex justify-end">
                            <Button className="bg-[#9E0000] hover:bg-[#9E0000]/90 dark:bg-[#D4AF37] dark:hover:bg-[#D4AF37]/90  text-white">
                              Schedule a Meeting
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-xl font-bold text-gray-500 dark:text:white mb-4">
                          What Students Say About This Mentor
                        </h3>
                        <div className="space-y-4">
                          <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4">
                            <p className="text-gray-400 italic mb-2">
                              "The way concepts were explained made complex
                              topics easy to understand. The mentor was always
                              available to clear doubts."
                            </p>
                            <p className="text-[#9E0000] dark:text-[#D4AF37] text-sm">
                              - Former Student
                            </p>
                          </div>
                          <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4">
                            <p className="text-gray-400 italic mb-2">
                              "The personalized attention and industry insights
                              were invaluable. I learned not just the theory but
                              practical applications."
                            </p>
                            <p className="text-[#9E0000] dark:text-[#D4AF37] text-sm">
                              - Former Student
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
