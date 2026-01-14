import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

export default function Experience() {
  const experiences = [
    {
      title: 'Web Development Intern',
      company: 'LetsGrowMore',
      duration: 'Dec 2025 – Jan 2026',
      location: 'Remote',
      description: [
        'Developed 4+ ReactJS web applications using functional components and hooks',
        'Integrated REST APIs and implemented form handling and validation',
        'Used Git and GitHub for version control and collaborative development',
      ],
    },
    {
      title: 'Software Development Engineer Intern',
      company: 'Desi QnA',
      duration: 'Jul 2025 – Nov 2025',
      location: 'Mumbai',
      description: [
        'Built responsive web pages using HTML, CSS, JavaScript, and ReactJS',
        'Worked on Node.js and Express backend integration and debugging',
        'Implemented database operations and optimized query performance',
      ],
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="experience" className="section-padding bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-600 transform -translate-x-1/2"></div>

          <motion.div className="space-y-12" variants={containerVariants}>
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`md:flex gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex justify-center md:w-1/2 relative">
                  <div className="absolute w-4 h-4 bg-blue-500 rounded-full left-1/2 transform -translate-x-1/2 mt-6 z-10 border-4 border-dark"></div>
                </div>

                {/* Content */}
                <motion.div
                  className={`md:w-1/2 bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 card-hover`}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <FaBriefcase className="text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                      <p className="text-blue-300 font-semibold">{exp.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <FaCalendar size={14} />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((point, idx) => (
                      <li key={idx} className="flex gap-3 text-gray-300">
                        <span className="text-blue-400 flex-shrink-0 mt-1">›</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
