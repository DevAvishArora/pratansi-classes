"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Linkedin, Twitter } from "lucide-react"
import { mentorsContent } from "@/lib/content"

export default function Mentors() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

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
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="mentors" className="py-20 bg-gray-50 dark:bg-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
            {mentorsContent.title}
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">{mentorsContent.description}</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {mentorsContent.mentors.map((mentor, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                z: 20,
                y: -15,
                rotateY: 5,
                rotateX: 5,
                scale: 1.05,
                transition: { duration: 0.3 },
              }}
              className="h-[400px] perspective-1000 cursor-pointer"
            >
              <div className="relative h-full w-full rounded-xl shadow-xl transform-style-3d transition-all duration-500 bg-white dark:bg-gray-800 overflow-hidden">
                {/* 3D Effect Elements */}
                <div className="absolute inset-0 bg-[#9E0000]/5 dark:bg-[#D4AF37]/5 pointer-events-none z-10"></div>

                {/* Main Content */}
                <div className="h-1/2 overflow-hidden flex items-center justify-center bg-gradient-to-b from-gray-100 to-white dark:from-gray-800 dark:to-gray-700">
                  {/* Passport-sized photo with frame */}
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#9E0000] dark:border-[#D4AF37] shadow-lg transform hover:scale-105 transition-transform duration-300">
                    <img
                      src={mentor.image || "/placeholder.svg?height=300&width=300"}
                      alt={mentor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 h-1/2">
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-4 rounded-lg shadow-lg h-full flex flex-col">
                    <h3 className="text-xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-1">{mentor.name}</h3>
                    <p className="text-[#9E0000] dark:text-[#D4AF37] font-medium mb-3">{mentor.role}</p>
                    <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 flex-grow overflow-hidden text-ellipsis line-clamp-3">
                      {mentor.bio}
                    </p>

                    <div className="flex gap-4 mt-auto">
                      <a
                        href="#"
                        className="text-[#9E0000] hover:text-[#D4AF37] dark:text-white dark:hover:text-[#D4AF37] transition-colors p-2 rounded-full bg-gray-100 dark:bg-gray-700"
                        aria-label={`${mentor.name}'s LinkedIn profile`}
                      >
                        <Linkedin size={18} />
                      </a>
                      <a
                        href="#"
                        className="text-[#9E0000] hover:text-[#D4AF37] dark:text-white dark:hover:text-[#D4AF37] transition-colors p-2 rounded-full bg-gray-100 dark:bg-gray-700"
                        aria-label={`${mentor.name}'s Twitter profile`}
                      >
                        <Twitter size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
