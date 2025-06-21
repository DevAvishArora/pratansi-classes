"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, Calendar, Users, DollarSign, Clock, FileCheck } from "lucide-react"
import { benefitsContent } from "@/lib/content"

const iconComponents: Record<string, any> = {
  Users: Users,
  Calendar: Calendar,
  Award: Award,
  DollarSign: DollarSign,
  Clock: Clock,
  FileCheck: FileCheck,
}

export default function WhyPratansi() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="why-us" className="py-20 bg-[#9E0000] dark:bg-[#700000]" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{benefitsContent.title}</h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">{benefitsContent.description}</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefitsContent.benefits.map((benefit, index) => {
            const IconComponent = iconComponents[benefit.icon]

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.2 },
                }}
                className="relative group"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 h-full hover:bg-white/20 transition-colors duration-300">
                  <div className="mb-4 relative">
                    <div className="absolute -inset-2 bg-[#D4AF37]/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative">
                      {IconComponent && <IconComponent className="h-10 w-10 text-[#D4AF37]" />}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-white/80">{benefit.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
