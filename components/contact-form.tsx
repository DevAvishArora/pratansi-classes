"use client";

import type React from "react";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { contactContent } from "@/lib/content";

export default function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormState((prev) => ({ ...prev, course: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Prepare form data
    const data = {
      name: formState.name,
      email: formState.email,
      phone: formState.phone,
      course: formState.course,
      message: formState.message,
    };

    try {
      const response = await fetch("https://formspree.io/f/xnnvbrdj", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormState({
          name: "",
          email: "",
          phone: "",
          course: "",
          message: "",
        });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        // handle error (optional)
        alert("There was an error submitting the form.");
      }
    } catch (error) {
      alert("There was an error submitting the form.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gray-50 dark:bg-gray-900"
      ref={ref}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-4">
            {contactContent.title}
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            {contactContent.description}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8"
          >
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {contactContent.success.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {contactContent.success.message}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-6">
                  {contactContent.formTitle}
                </h3>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="dark:text-white">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="dark:text-white">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="Your email"
                        required
                        className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="dark:text-white">
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                        required
                        className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="course" className="dark:text-white">
                      Course Interested In
                    </Label>
                    <Select
                      value={formState.course}
                      onValueChange={handleSelectChange}
                    >
                      <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800">
                        <SelectItem value="spoken-english">
                          Spoken English
                        </SelectItem>
                        <SelectItem value="java">Java Programming</SelectItem>
                        <SelectItem value="mern">MERN Stack</SelectItem>
                        <SelectItem value="frontend">
                          Frontend Development
                        </SelectItem>
                        <SelectItem value="backend">Backend APIs</SelectItem>
                        <SelectItem value="sql">SQL & Databases</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message" className="dark:text-white">
                      Message (Optional)
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Any specific questions or requirements?"
                      rows={4}
                      className="dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#9E0000] hover:bg-[#9E0000]/90 dark:bg-[#D4AF37] dark:hover:bg-[#D4AF37]/90 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex flex-col gap-4"
          >
            <h3 className="text-xl font-bold text-[#9E0000] dark:text-[#D4AF37] mb-6">
              Frequently Asked Questions
            </h3>
            <div>
              <details className="mb-4">
                <summary className="cursor-pointer font-semibold text-gray-800 dark:text-white">
                  Are all classes online?
                </summary>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Yes, all our classes are conducted 100% online. You can join
                  from anywhere!
                </p>
              </details>
              <details className="mb-4">
                <summary className="cursor-pointer font-semibold text-gray-800 dark:text-white">
                  How do I join a class after registration?
                </summary>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  After registration, you will receive an email with joining
                  instructions and a meeting link.
                </p>
              </details>
              <details className="mb-4">
                <summary className="cursor-pointer font-semibold text-gray-800 dark:text-white">
                  What courses do you offer?
                </summary>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  We offer Spoken English, Java Programming, MERN Stack,
                  Frontend Development, Backend APIs, and SQL & Databases.
                </p>
              </details>
              <details className="mb-4">
                <summary className="cursor-pointer font-semibold text-gray-800 dark:text-white">
                  How can I contact support?
                </summary>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  You can use the contact form or find our contact details in
                  the website footer.
                </p>
              </details>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
