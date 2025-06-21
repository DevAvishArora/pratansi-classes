import Link from "next/link"
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react"
import { footerContent, siteConfig } from "@/lib/content"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#9E0000] dark:bg-[#700000] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div>
            <Link href="/" className="flex items-center mb-4">
              <div className="h-10 w-10 bg-[#9E0000] dark:bg-[#D4AF37] flex items-center justify-center rounded-md border-2 border-white">
                <span className="text-white dark:text-[#9E0000] font-bold text-xl">{siteConfig.logo}</span>
              </div>
              <span className="ml-2 text-white font-bold text-xl">{siteConfig.name}</span>
            </Link>
            <p className="text-white/80 mb-4">{footerContent.about}</p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {footerContent.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center group"
                  >
                    <span className="transform translate-x-0 group-hover:translate-x-2 transition-transform">→</span>
                    <span className="ml-2">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Our Courses</h3>
            <ul className="space-y-2">
              {footerContent.courses.map((course, index) => (
                <li key={index}>
                  <Link
                    href={course.href}
                    className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center group"
                  >
                    <span className="transform translate-x-0 group-hover:translate-x-2 transition-transform">→</span>
                    <span className="ml-2">{course.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <address className="not-italic text-white/70 space-y-2">
              {footerContent.contact.address.split("\n").map((line, i) => (
                <p key={i}>{line}</p>
              ))}
              <p>Phone: {footerContent.contact.phone}</p>
              <p>Email: {footerContent.contact.email}</p>
            </address>
            <div className="mt-4">
              <Link href="#contact" className="text-[#D4AF37] hover:underline">
                {footerContent.joinText}
              </Link>
            </div>
          </div>
        </div>

        <hr className="border-white/20 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/70 text-sm">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {footerContent.legalLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-white/70 hover:text-[#D4AF37] text-sm transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
