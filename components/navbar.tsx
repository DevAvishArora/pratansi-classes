"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { navLinks, siteConfig } from "@/lib/content";
import { ThemeToggle } from "./theme-toggle";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const buttonVariants = {
    whileHover: {
      scale: 1.05,
      transition: { duration: 0.2 },
    },
    whileTap: { scale: 0.95 },
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        scrolled
          ? "bg-[#9E0000]/95 dark:bg-[#700000]/95 shadow-md py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <div className="h-10 w-10 bg-[#9E0000] dark:bg-[#D4AF37] flex items-center justify-center rounded-md border-2 border-white">
            <span className="text-white dark:text-[#9E0000] font-bold text-xl">
              {siteConfig.logo}
            </span>
          </div>
          <span className="ml-2 text-white font-bold text-xl">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <motion.div
              key={link.name}
              whileHover={{ y: -2 }}
              className="relative"
            >
              <a
                href={link.href}
                className="text-white hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-colors"
                onClick={async (e) => {
                  e.preventDefault();
                  if (link.href === "#") return;
                  if (pathname === "/") {
                    const element = document.querySelector(link.href);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  } else {
                    router.push("/" + link.href);
                  }
                }}
              >
                {link.name}
              </a>
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] dark:bg-[#D4AF37] origin-left"
              />
            </motion.div>
          ))}
          <ThemeToggle />
          <motion.div
            variants={buttonVariants}
            whileHover="whileHover"
            whileTap="whileTap"
            className="overflow-hidden relative"
          >
            <Button className="bg-[#D4AF37] dark:bg-[#D4AF37] hover:bg-[#D4AF37]/90 dark:hover:bg-[#D4AF37]/90 text-white font-medium relative z-10">
              Book a Free Demo
            </Button>
            <motion.div
              className="absolute inset-0 bg-white/20 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center md:hidden space-x-3">
          <ThemeToggle />
          <button className="text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-[#9E0000] dark:bg-[#700000] absolute top-full left-0 right-0 shadow-lg overflow-hidden"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <a
                  href={link.href}
                  className="text-white hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-colors py-2 block"
                  onClick={async (e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    if (link.href === "#") return;
                    if (pathname === "/") {
                      const element = document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    } else {
                      router.push("/" + link.href);
                    }
                  }}
                >
                  {link.name}
                </a>
              </motion.div>
            ))}
            <Button className="bg-[#D4AF37] dark:bg-[#D4AF37] hover:bg-[#D4AF37]/90 dark:hover:bg-[#D4AF37]/90 text-white font-medium w-full">
              Book a Free Demo
            </Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
