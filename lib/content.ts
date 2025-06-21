// Centralized content file for the entire website

export const siteConfig = {
  name: "Pratansi Classes",
  logo: "प्र",
  description:
    "Empowering students with practical skills for a successful career in the global marketplace.",
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Why Us", href: "#why-us" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Mentors", href: "#mentors" },
  { name: "Contact", href: "#contact" },
];
export const heroContent = {
  title: "Master English & Code with the Best",
  subtitle: "Interactive. Affordable. Career-Focused.",
  cta: "Book a Free Demo",
  watchText: "Watch Success Stories",
  videos: [
    "/videos/hero/Video_1.mp4",
    "/videos/hero/Video_2.mp4",
    "/videos/hero/Video_3.mp4",
    "/videos/hero/Video_4.mp4",
  ],
};

export const aboutContent = {
  title: "About Pratansi Classes",
  description:
    "Founded with a vision to bridge the gap between traditional education and industry demands, Pratansi Classes offers specialized courses in English communication and programming skills that are essential in today's competitive job market.",
  founderMessage:
    "At Pratansi, we believe in empowering students with practical skills that open doors to global opportunities. Our teaching methodology focuses on interactive learning, real-world applications, and personalized mentorship to ensure every student achieves their full potential.",
  founderName: "Founder, Pratansi Classes",
  mission:
    "To provide accessible, quality education that transforms students into industry-ready professionals.",
  vision:
    "To become the leading institute for practical skill development in communication and technology.",
  values: "Excellence, Innovation, Integrity, and Student-Centered Learning.",
};

export const coursesContent = {
  title: "Courses Offered",
  description:
    "Our carefully designed courses focus on practical skills that are in high demand in today's job market.",
  courses: [
    {
      title: "Spoken English",
      levels: "Basic → Fluent",
      duration: "3 months",
      highlights: [
        "Accent Training",
        "Public Speaking",
        "Business Communication",
      ],
      icon: "🗣️",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      detailedDescription:
        "Our Spoken English course is designed to boost your confidence in communication. Starting from basic conversation skills to advanced public speaking techniques, we cover everything you need to excel in professional English communication.",
      curriculum: [
        "Week 1-2: Basic Communication & Pronunciation",
        "Week 3-4: Conversation Practice & Vocabulary Building",
        "Week 5-6: Grammar in Conversation & Fluency Practice",
        "Week 7-8: Professional Communication & Email Writing",
        "Week 9-10: Presentation Skills & Public Speaking",
        "Week 11-12: Interview Preparation & Business Communication",
      ],
      batchTimings: [
        "Weekdays: 7AM-9AM",
        "Weekdays: 6PM-8PM",
        "Weekends: 10AM-2PM",
      ],
      fee: "₹12,000",
    },
    {
      title: "Java Programming",
      levels: "Beginner to Advanced",
      duration: "4 months",
      highlights: ["Core Java", "OOP Concepts", "Project Development"],
      icon: "☕",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      detailedDescription:
        "Master Java programming from fundamentals to advanced concepts with our comprehensive Java course. Learn object-oriented programming, data structures, and build real-world applications with expert guidance.",
      curriculum: [
        "Week 1-3: Java Fundamentals & Syntax",
        "Week 4-6: Object-Oriented Programming",
        "Week 7-9: Data Structures & Algorithms",
        "Week 10-12: Database Connectivity & JDBC",
        "Week 13-15: GUI Development with JavaFX",
        "Week 16: Final Project Development",
      ],
      batchTimings: [
        "Weekdays: 9AM-11AM",
        "Weekdays: 7PM-9PM",
        "Weekends: 2PM-6PM",
      ],
      fee: "₹18,000",
    },
    {
      title: "MERN Stack",
      levels: "Comprehensive",
      duration: "6 months",
      highlights: ["MongoDB", "Express.js", "React", "Node.js"],
      icon: "⚛️",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      detailedDescription:
        "Build full-stack web applications with our MERN Stack course. Learn MongoDB, Express.js, React, and Node.js to create modern, scalable web applications from scratch to deployment.",
      curriculum: [
        "Month 1: JavaScript Fundamentals & Advanced Concepts",
        "Month 2: Node.js & Express.js Backend Development",
        "Month 3: MongoDB Database & API Development",
        "Month 4: React Fundamentals & Hooks",
        "Month 5: Advanced React & State Management",
        "Month 6: Full Stack Integration & Project Deployment",
      ],
      batchTimings: [
        "Weekdays: 10AM-12PM",
        "Weekdays: 7PM-9PM",
        "Weekends: 9AM-1PM",
      ],
      fee: "₹25,000",
    },
    {
      title: "Frontend Development",
      levels: "HTML, CSS, JS, React",
      duration: "4 months",
      highlights: [
        "Responsive Design",
        "UI/UX Principles",
        "Modern Frameworks",
      ],
      icon: "🎨",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      detailedDescription:
        "Learn to build beautiful, responsive user interfaces with our Frontend Development course. Master HTML, CSS, JavaScript, and React to create stunning web experiences that work on all devices.",
      curriculum: [
        "Week 1-3: HTML5 & CSS3 Fundamentals",
        "Week 4-6: Responsive Web Design & CSS Frameworks",
        "Week 7-9: JavaScript Fundamentals & DOM Manipulation",
        "Week 10-12: Modern JavaScript & ES6+ Features",
        "Week 13-15: React.js & Component-Based Architecture",
        "Week 16: Portfolio Project Development",
      ],
      batchTimings: [
        "Weekdays: 8AM-10AM",
        "Weekdays: 6PM-8PM",
        "Weekends: 10AM-2PM",
      ],
      fee: "₹16,000",
    },
    {
      title: "Backend APIs",
      levels: "Node.js, Express",
      duration: "3 months",
      highlights: ["RESTful APIs", "Authentication", "Database Integration"],
      icon: "🔌",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      detailedDescription:
        "Build robust backend systems and APIs with our Backend Development course. Learn server-side programming, database integration, authentication, and deployment of scalable web services.",
      curriculum: [
        "Week 1-2: Introduction to Node.js & npm",
        "Week 3-4: Express.js Framework & Middleware",
        "Week 5-6: RESTful API Design & Development",
        "Week 7-8: Database Integration (MongoDB & SQL)",
        "Week 9-10: Authentication & Authorization",
        "Week 11-12: Testing, Error Handling & Deployment",
      ],
      batchTimings: [
        "Weekdays: 9AM-11AM",
        "Weekdays: 7PM-9PM",
        "Weekends: 2PM-6PM",
      ],
      fee: "₹15,000",
    },
    {
      title: "SQL & Databases",
      levels: "Fundamentals to Advanced",
      duration: "2 months",
      highlights: ["Query Optimization", "Database Design", "Data Modeling"],
      icon: "🗄️",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      detailedDescription:
        "Master database management and SQL with our comprehensive course. Learn database design, SQL querying, optimization techniques, and integration with applications.",
      curriculum: [
        "Week 1-2: Database Fundamentals & SQL Basics",
        "Week 3-4: Advanced SQL Queries & Joins",
        "Week 5-6: Database Design & Normalization",
        "Week 7-8: Performance Optimization & Indexing",
      ],
      batchTimings: [
        "Weekdays: 10AM-12PM",
        "Weekdays: 6PM-8PM",
        "Weekends: 9AM-1PM",
      ],
      fee: "₹10,000",
    },
  ],
};

export const benefitsContent = {
  title: "Why Choose Pratansi?",
  description:
    "We offer more than just courses - we provide a complete learning experience designed for your success.",
  benefits: [
    {
      title: "Industry Experts",
      description: "Learn from professionals with years of industry experience",
      icon: "Users",
    },
    {
      title: "Free Demo Class",
      description: "Experience our teaching methodology before you commit",
      icon: "Calendar",
    },
    {
      title: "Personalized Mentorship",
      description: "Get one-on-one guidance tailored to your learning pace",
      icon: "Award",
    },
    {
      title: "Affordable Pricing",
      description: "Quality education that doesn't break the bank",
      icon: "DollarSign",
    },
    {
      title: "Flexible Timings",
      description: "Choose from multiple batches that fit your schedule",
      icon: "Clock",
    },
    {
      title: "Certification on Completion",
      description:
        "Receive industry-recognized certificates to boost your resume",
      icon: "FileCheck",
    },
  ],
};

export const testimonialsContent = {
  title: "Success Stories",
  description:
    "Hear from our students who have transformed their careers with our courses.",
  testimonials: [
    {
      name: "Rahul Sharma",
      course: "MERN Stack Development",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote:
        "The personalized attention I received at Pratansi Classes helped me land a job as a full-stack developer within a month of completing my course.",
    },
    {
      name: "Priya Patel",
      course: "Spoken English",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote:
        "My confidence in speaking English has improved dramatically. The interactive sessions and real-world practice scenarios made all the difference.",
    },
    {
      name: "Amit Kumar",
      course: "Java Programming",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote:
        "The practical approach to teaching Java concepts helped me understand complex topics easily. The mentors are always available to clear doubts.",
    },
    {
      name: "Sneha Gupta",
      course: "Frontend Development",
      image:
        "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote:
        "I was able to build my portfolio during the course itself, which helped me showcase my skills to potential employers. Highly recommended!",
    },
  ],
  ctaText: "Watch Video Testimonials",
  statsText: "Over 500+ students trained and placed in top companies",
};

export const mentorsContent = {
  title: "Meet Your Mentors",
  description:
    "Learn from industry professionals who are passionate about teaching and committed to your success.",
  mentors: [
    {
      name: "Pratibha Prasad",
      role: "English Language Expert",
      image:
        "/mentors/pratiba.jpeg",
      bio: "15+ years of experience in teaching English to non-native speakers. Specialized in accent reduction and business communication.",
    },
    {
      name: "Vasudha Prasad",
      role: "English Language Expert",
      image:
        "/mentors/vasudha.jpeg",
      bio: "Senior developer with expertise in MERN stack and modern web technologies. Previously worked at top tech companies.",
    },
    {
      name: "Avish Arora",
      role: "Full Stack Developer",
      image:
        "/mentors/avish.jpg",
      bio: "Java expert with industry experience at top tech companies. Passionate about teaching programming fundamentals.",
    },
    {
      name: "Rishank Singh",
      role: "Java Specialist",
      image:
        "/mentors/rishank.jpg",
      bio: "UI/UX enthusiast with a passion for creating beautiful interfaces. Has worked on projects for major brands.",
    },
    
  ],
};

export const videoHighlightsContent = {
  title: "Video Highlights",
  description:
    "See how our classes feel and what makes our teaching methodology special.",
  videoUrl:  "/videos/hero/Video_4.mp4",
  thumbnailUrl:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  captionText: "See How Our Classes Feel",
};

export const ctaContent = {
  title: "Ready to Level Up?",
  description:
    "Join Pratansi Classes today and transform your career with in-demand skills.",
  buttonText: "Enroll Now",
  bottomText: "First class is free. Limited seats available!",
};

export const contactContent = {
  title: "Get in Touch",
  description:
    "Have questions or ready to start your learning journey? Reach out to us!",
  formTitle: "Send us a Message",
  success: {
    title: "Thank You!",
    message:
      "Your message has been sent successfully. We'll get back to you shortly.",
  },
  location: {
    title: "Our Location",
    address: "123 Education Street, Knowledge Park,\nCity Name - 123456",
  },
  phone: {
    title: "Call Us",
    numbers: ["+91 98765 43210", "+91 12345 67890"],
  },
  email: {
    title: "Email Us",
    addresses: ["info@pratansiclasses.com", "admissions@pratansiclasses.com"],
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2613173278896!2d73.91411841489441!3d18.562253387384868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3bf%3A0x6f7fdcc8e4d6c77e!2sEducation%20Center!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin",
  whatsappNumber: "916375300236",
};

export const footerContent = {
  about:
    "Empowering students with practical skills for a successful career in the global marketplace.",
  quickLinks: [
    { name: "About Us", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Our Mentors", href: "#mentors" },
    { name: "Contact Us", href: "#contact" },
  ],
  courses: [
    { name: "Spoken English", href: "#" },
    { name: "Java Programming", href: "#" },
    { name: "MERN Stack", href: "#" },
    { name: "Frontend Development", href: "#" },
    { name: "Backend APIs", href: "#" },
    { name: "SQL & Databases", href: "#" },
  ],
  contact: {
    address: "123 Education Street, Knowledge Park,\nCity Name - 123456",
    phone: "+91 98765 43210",
    email: "info@pratansiclasses.com",
  },
  joinText: "Join the Future of Learning",
  legalLinks: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
};
