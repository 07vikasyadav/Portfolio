import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {
  const [expandedId, setExpandedId] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Cricket Odyssey – Real-Time Multiplayer Game',
      shortDescription:
        'Developed backend architecture for real-time multiplayer gameplay with optimized game logic.',
      fullDescription:
        'Developed the back-end for Cricket Odyssey, a real-time multiplayer game, enhancing player engagement through Socket.IO implementation. Built robust game logic with event handling and real-time state synchronization. Implemented Redis for efficient session management and caching.',
      tech: ['Node.js', 'Socket.IO', 'Redis', 'JavaScript'],
      highlights: [
        'Increased engagement by 30%',
        '99% uptime achieved',
        'Reduced latency by 35%',
      ],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 2,
      title: 'AI Receptionist & Appointment Booking Agent',
      shortDescription:
        'Built an AI virtual receptionist to automate booking, rescheduling, and confirmations.',
      fullDescription:
        'Built an AI virtual receptionist to automate booking, rescheduling, and confirmations with advanced NLP capabilities. Handled 50+ simulated patient interactions with natural language processing. Implemented context awareness and intent recognition for improved user experience.',
      tech: ['Python', 'Generative AI', 'NLP', 'FastAPI'],
      highlights: [
        'Handled 50+ simulated interactions',
        'Automated booking process',
        'Advanced NLP integration',
      ],
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 3,
      title: 'E-Commerce Web Application',
      shortDescription:
        'Full-stack e-commerce platform with authentication, cart management, and secure payment integration.',
      fullDescription:
        'Developed GrowLance, an e-commerce platform for local businesses with full authentication and payment integration. Implemented Razorpay payment gateway with secure transaction handling. Utilized Cloudinary for image optimization, reducing load time by 50%.',
      tech: ['React', 'Node.js', 'MongoDB', 'Razorpay', 'Cloudinary'],
      highlights: [
        'JWT authentication',
        'Razorpay integration',
        '50% load time reduction',
      ],
      github: 'https://github.com',
      live: 'https://example.com',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="projects" className="section-padding">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl overflow-hidden card-hover group"
              whileHover={{ y: -8 }}
            >
              {/* Project image placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center border-b border-blue-500/20">
                <div className="text-5xl opacity-30">📱</div>
              </div>

              <div className="p-8 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {expandedId === project.id ? project.fullDescription : project.shortDescription}
                </p>

                {/* Read More Button */}
                <button
                  onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                  className="text-blue-400 hover:text-blue-300 transition-colors font-semibold mb-6 text-left"
                >
                  {expandedId === project.id ? 'Read Less' : 'Read More'}
                </button>

                {/* Highlights */}
                {expandedId === project.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-6"
                  >
                    <p className="text-sm font-semibold text-blue-300 mb-2">Key Achievements:</p>
                    <ul className="space-y-1">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-gray-400 flex gap-2">
                          <span className="text-blue-400 flex-shrink-0">✓</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {/* Tech Stack */}
                <div className="mb-6 flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-6 border-t border-blue-500/20">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <FaGithub />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <FaExternalLinkAlt />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all projects button */}
        <motion.div variants={itemVariants} className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 border-2 border-blue-500 rounded-lg font-semibold hover:bg-blue-500/10 transition-all duration-300"
          >
            View All Projects on GitHub
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
