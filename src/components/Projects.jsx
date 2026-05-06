import { useState } from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "Wanderlust – Travel & Stay Booking Platform",
      description: "A full-stack travel accommodation platform inspired by Airbnb that enables users to explore destinations, view detailed property listings, and book stays seamlessly. The platform features secure user authentication, interactive maps for location-based discovery, dynamic pricing, and a responsive UI. Wanderlust focuses on delivering a smooth booking experience while ensuring scalability, performance, and real-world usability.",
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
      image: "/images/wanderlust-preview.png",
      liveLink: "https://github.com/Rajan048/wander",
      highlights: [
        "User authentication and role-based access control",
        "Interactive map-based property discovery",
        "Dynamic property listings with images and pricing",
        "Secure booking flow with real-time data handling",
        "Responsive and mobile-friendly UI",
        "Designed for scalability and real-world deployment"
      ]
    },

    {
      title: "Meetify – Real-Time Video Calling Platform",
      description: "A real-time video communication platform built using WebRTC and Socket.io that enables seamless peer-to-peer video calls with low latency. Meetify supports secure room-based meetings, real-time audio/video streaming, and instant signaling for connection setup. The application is designed with a scalable backend and a responsive frontend, delivering a smooth and reliable virtual meeting experience similar to modern video conferencing tools.",
      tech: ["WebRTC", "React.js", "Node.js", "Express.js", "Socket.io"],
      image: "/images/meetify-preview.png",
      liveLink: "https://meetify-vfsr.onrender.com",
      highlights: [
        "Real-time peer-to-peer video and audio communication",
        "Room-based meeting system with unique meeting IDs",
        "Low-latency signaling using Socket.io",
        "Supports multiple participants",
        "Responsive UI optimized for desktop and mobile",
        "Scalable backend architecture for real-time communication"
      ]
    },

    {
      title: "Rural Learning Platform – Gamified Education System",
      description: "A comprehensive gamified learning platform designed to improve educational accessibility in rural and low-connectivity regions. The system supports multilingual content delivery, offline-first learning with data synchronization, and interactive educational games. It enables students to track progress through points, badges, and leaderboards, while educators can manage courses, lessons, and analytics through a centralized dashboard. Built with a scalable backend to support real-world deployment in resource-constrained environments.",
      tech: ["Django", "Django REST Framework", "Python", "PostgreSQL", "HTML", "CSS", "JavaScript"],
      image: "/images/rural-learning-preview.png",
      liveLink: "https://sih-project-f80o.onrender.com",
      highlights: [
        "Offline-first learning with content synchronization",
        "Gamification system with points, badges, and leaderboards",
        "Multilingual support (English, Hindi, Odia)",
        "Secure user authentication with email verification",
        "Course, lesson, and content management for educators",
        "Progress tracking and learning analytics",
        "Designed for rural and low-internet accessibility"
      ]
    },

    {
      title: "Reboot AI – Intelligent Chatbot Assistant",
      description: "An AI-powered conversational chatbot designed to provide instant, context-aware responses through a clean and interactive web interface. Reboot AI enables users to ask questions, seek assistance, and receive intelligent replies in real time. The system integrates modern AI APIs for natural language understanding while maintaining a lightweight frontend and efficient backend architecture, making it suitable for educational, productivity, and support use cases.",
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "AI API"],
      image: "/images/rebootai-preview.png",
      liveLink: "https://github.com/Rajan048/RebootAIChatBot",
      highlights: [
        "Real-time AI-powered conversational responses",
        "Clean and responsive chat interface",
        "Efficient request–response handling with backend integration",
        "Designed for extensibility across multiple use cases",
        "Lightweight and fast user experience",
        "Practical implementation of AI-driven user interaction"
      ]
    },

    {
      title: "Tomato - Online Food Delivery Platform",
      description: "A full-stack food delivery web application that allows users to browse restaurants, explore menus, add items to cart, and place orders seamlessly. The platform focuses on a smooth user experience with responsive design, and secure order handling. Built with a modular architecture, Tomato demonstrates end-to-end development skills, from frontend UI design to backend API integration and database management.",
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
      image: "/images/food-delivery-preview.png",
      liveLink: "https://github.com/Rajan048/food-delivery",
      highlights: [
        "Restaurant and menu browsing system",
        "Order placement and tracking flow",
        "Responsive UI for desktop devices",
        "Backend APIs for orders and data handling",
        "Scalable architecture for real-world food delivery use cases"
      ]
    }

  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="projects" className="section-padding bg-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-12"
        >
          <h4 className="font-mono text-sm text-muted mb-2">PORTFOLIO</h4>
          <h2 className="text-2xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-16 h-[2px] bg-light opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          {/* Project selector - mobile version */}
          <motion.div
            className="md:hidden w-full mb-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-muted">SELECT PROJECT</p>
              <div className="text-xs text-muted">{activeProject + 1}/{projects.length}</div>
            </div>
            <div className="flex overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`snap-start flex-shrink-0 w-[75%] mr-3 p-4 cursor-pointer transition-all duration-300 ${activeProject === index
                    ? "bg-secondary bg-opacity-50 border border-light border-opacity-20"
                    : "bg-secondary bg-opacity-10 border border-muted border-opacity-10"
                    }`}
                  onClick={() => setActiveProject(index)}
                  whileTap={{ scale: 0.98 }}
                >
                  <h3 className={`font-medium text-sm mb-1 ${activeProject === index ? "text-light" : "text-muted"
                    }`}>
                    {project.title.split(" - ")[0]}
                  </h3>
                  <p className="text-xs text-muted line-clamp-1">
                    {project.tech.slice(0, 3).join(", ")}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Project selector - desktop version */}
          <motion.div
            className="hidden md:block md:col-span-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`border-l border-muted ${activeProject === index ? "border-opacity-100" : "border-opacity-20"
                  } p-4 cursor-pointer transition-all duration-300 ${activeProject === index ? "bg-secondary bg-opacity-30" : ""
                  }`}
                onClick={() => setActiveProject(index)}
                whileHover={{
                  backgroundColor: "rgba(26, 26, 26, 0.3)",
                  transition: { duration: 0.2 }
                }}
              >
                <h3 className={`font-medium text-sm mb-1 ${activeProject === index ? "text-light" : "text-muted"
                  }`}>
                  {project.title.split(" - ")[0]}
                </h3>
                <p className="text-xs text-muted line-clamp-1">
                  {project.tech.slice(0, 3).join(", ")}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Project details */}
          <motion.div
            className="col-span-1 md:col-span-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={activeProject}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="bg-secondary bg-opacity-20 p-4 md:p-6 border border-muted border-opacity-10"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h3 className="text-lg md:text-xl font-semibold mb-3">{projects[activeProject].title}</h3>
              <p className="text-sm md:text-base text-muted mb-4 md:mb-6 leading-relaxed">
                {projects[activeProject].description}
              </p>

              <div className="mb-4 md:mb-6">
                <h4 className="text-xs md:text-sm font-mono text-light mb-2 md:mb-3">KEY HIGHLIGHTS</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {projects[activeProject].highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2">
                      {/* <span className="text-light opacity-50 mt-1">→</span> */}
                      <span className="text-xs md:text-sm"> - {highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs md:text-sm font-mono text-light mb-2 md:mb-3">TECHNOLOGIES</h4>
                <div className="flex flex-wrap gap-2">
                  {projects[activeProject].tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs py-1 px-2 md:px-3 bg-primary border border-muted border-opacity-20 rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {projects[activeProject].liveLink && (
                <div className="mt-6 md:mt-8 flex justify-center md:justify-end">
                  <a
                    href={projects[activeProject].liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs inline-flex items-center px-5 py-2 md:px-6 md:py-2 border border-light hover:bg-light hover:bg-opacity-5 transition-all duration-300 group"
                  >
                    VIEW PROJECT
                    <svg className="ml-2 w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
