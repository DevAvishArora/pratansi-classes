import Hero from "@/components/hero"
import AboutUs from "@/components/about-us"
import Courses from "@/components/courses"
import WhyPratansi from "@/components/why-pratansi"
import Testimonials from "@/components/testimonials"
import Mentors from "@/components/mentors"
import VideoHighlights from "@/components/video-highlights"
import JoinNowCta from "@/components/join-now-cta"
import ContactForm from "@/components/contact-form"
import { MovingBackground } from "@/components/ui/moving-background"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* <MovingBackground /> */}
      <Hero />
      <AboutUs />
      <Courses />
      <WhyPratansi />
      <Testimonials />
      <Mentors />
      <VideoHighlights />
      <JoinNowCta />
      <ContactForm />
    </main>
  )
}
