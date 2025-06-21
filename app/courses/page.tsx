"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { coursesContent } from "@/lib/content"
import CourseDetails from "@/components/course-details"
import { Search, Filter, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CoursesPage() {
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterOpen, setFilterOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const categories = ["All", "Programming", "Language", "Web Development", "Database"]

  const filteredCourses = coursesContent.courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Programming" && course.title.includes("Java")) ||
      (selectedCategory === "Language" && course.title.includes("English")) ||
      (selectedCategory === "Web Development" &&
        (course.title.includes("Frontend") || course.title.includes("MERN") || course.title.includes("Backend"))) ||
      (selectedCategory === "Database" && course.title.includes("SQL"))

    return matchesSearch && matchesCategory
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

   const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const handleCourseClick = (course: any) => {
    setSelectedCourse(course)
    setIsDetailsOpen(true)
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">All Courses</h1>
              <p className="text-gray-500 max-w-2xl">
                Explore our comprehensive range of courses designed to help you master in-demand skills for today's job
                market.
              </p>
            </div>
            <Link href="/#courses">
              <Button variant="outline" className="border-[#9E0000] dark:border-[#D4AF37] text-[#9E0000] dark:text-[#D4AF37] hover:bg-[#9E0000]/10 dark:hover:bg-[#D4AF37]/10 transition-colors">
                Back to Featured Courses
              </Button>
            </Link>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border dark:border-gray-700 rounded-md bg-white dark:bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#9E0000] dark:focus:ring-[#D4AF37] focus:border-transparent"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="flex items-center justify-between w-full md:w-48 px-4 py-3 bg-white dark:bg-gray-700 border dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-[#9E0000] dark:focus:ring-[#D4AF37] transition-colors"
              >
                <div className="flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  <span>{selectedCategory}</span>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${filterOpen ? "transform rotate-180" : ""}`} />
              </button>

              {filterOpen && (
                <div className="absolute z-10 mt-1 w-full  bg-white dark:bg-gray-700  border dark:border-gray-600 rounded-md shadow-lg">
                  <ul className="py-1">
                    {categories.map((category) => (
                      <li key={category}>
                        <button
                          className={`block w-full text-left px-4 py-2 text-sm ${
                            selectedCategory === category
                              ? "bg-[#9E0000]/20 dark:bg-[#D4AF37]/20 text-[#9E0000] dark:text-[#D4AF37]"
                              : "text-gray-500 hover:bg-gray-400 dark:hover:bg-gray-600"
                          }`}
                          onClick={() => {
                            setSelectedCategory(category)
                            setFilterOpen(false)
                          }}
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-gray-50 dark:bg-gray-800  rounded-xl overflow-hidden shadow-lg"
              >
                <div className="relative h-48">
                  <img
                    src={course.image || "/placeholder.svg?height=300&width=500"}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 bg-[#9E0000] dark:bg-[#D4AF37] text-white dark:text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                    {course.duration}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-500 dark:text-white">{course.title}</h3>
                    <div className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-yellow-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="ml-1 text-gray-500">{course.rating}/5</span>
                    </div>
                  </div>

                  <p className="text-gray-400 mb-4">{course.levels}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {course.highlights.slice(0, 3).map((highlight, idx) => (
                      <span key={idx} className="px-2 py-1 bg-[#D4AF37]/20 dark:bg-[#9E0000]/20 text-[#9E0000] dark:text-[#D4AF37] text-xs rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <Button
                    onClick={() => handleCourseClick(course)}
                    className="w-full bg-[#9E0000] hover:bg-[#9E0000]/90 text-gray-300 dark:bg-[#D4AF37] dark:hover:bg-[#D4AF37]/90"
                  >
                    View Details
                  </Button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">No courses found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <CourseDetails
          isOpen={isDetailsOpen}
          course={selectedCourse}
          onClose={() => {
            setIsDetailsOpen(false)
          }}
        />
      )}
    </main>
  )
}
