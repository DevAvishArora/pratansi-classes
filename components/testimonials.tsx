"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { testimonialsContent } from "@/lib/content"

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [showControls, setShowControls] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }

  useEffect(() => {
    resetTimeout()
    if (autoplay) {
      timeoutRef.current = setTimeout(
        () => setCurrent((prev) => (prev === testimonialsContent.testimonials.length - 1 ? 0 : prev + 1)),
        5000,
      )
    }
    return () => resetTimeout()
  }, [current, autoplay])

  const next = () => {
    setAutoplay(false)
    setCurrent((prev) => (prev === testimonialsContent.testimonials.length - 1 ? 0 : prev + 1))
  }

  const prev = () => {
    setAutoplay(false)
    setCurrent((prev) => (prev === 0 ? testimonialsContent.testimonials.length - 1 : prev - 1))
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4"
          >
            {testimonialsContent.title}
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            {testimonialsContent.description}
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
        >
          <div className="overflow-hidden relative">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonialsContent.testimonials.map((testimonial, index) => (
                <div key={index} className="min-w-full">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-md">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                      <div className="flex-shrink-0">
                        <img
                          src={testimonial.image || "/placeholder.svg?height=80&width=80"}
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-[#9E0000] dark:border-[#D4AF37]"
                        />
                      </div>
                      <div className="flex-grow">
                        <blockquote className="text-lg italic text-gray-700 dark:text-gray-300 mb-4">
                          "{testimonial.quote}"
                        </blockquote>
                        <div className="font-semibold text-[#9E0000] dark:text-[#D4AF37]">{testimonial.name}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.course}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow Controls - Visible on hover */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: showControls ? 1 : 0 }}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-lg hover:bg-white dark:hover:bg-gray-700 transition-colors z-10"
            onClick={prev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6 text-[#9E0000] dark:text-[#D4AF37]" />
          </motion.button>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: showControls ? 1 : 0 }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-lg hover:bg-white dark:hover:bg-gray-700 transition-colors z-10"
            onClick={next}
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6 text-[#9E0000] dark:text-[#D4AF37]" />
          </motion.button>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-6 gap-1">
            {testimonialsContent.testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setAutoplay(false)
                  setCurrent(index)
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  current === index ? "w-8 bg-[#9E0000] dark:bg-[#D4AF37]" : "bg-gray-300 dark:bg-gray-600"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-12 text-center">
            <Button className="bg-[#9E0000] dark:bg-[#D4AF37] hover:bg-[#9E0000]/90 dark:hover:bg-[#D4AF37]/90 text-white flex items-center gap-2 mx-auto">
              <Play size={16} />
              {testimonialsContent.ctaText}
            </Button>
            <p className="mt-4 text-gray-600 dark:text-gray-400">{testimonialsContent.statsText}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
