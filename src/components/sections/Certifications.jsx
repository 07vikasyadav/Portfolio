import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';

export default function Certifications() {
  const certifications = [
    {
      title: 'Namaste NodeJS',
      issuer: 'NamasteDev',
      description: 'Backend Development with Node.js & Express',
      year: '2024',
      icon: '🔧',
      link: 'https://example.com/certificate1',
    },
    {
      title: 'Frontend System Design',
      issuer: 'NamasteDev',
      description: 'Advanced Frontend Architecture & Patterns',
      year: '2023',
      icon: '🎨',
      link: 'https://example.com/certificate2',
    },
    {
      title: 'Python Programming',
      issuer: 'Telusko',
      description: 'Core Python Concepts & Implementation',
      year: '2023',
      icon: '🐍',
      link: 'https://example.com/certificate3',
    },
    {
      title: '5-Star Problem Solving',
      issuer: 'HackerRank',
      description: 'Algorithm & Data Structure Mastery',
      year: '2023',
      icon: '⭐',
      link: 'https://example.com/certificate4',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="certifications" className="section-padding bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Certificates</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <motion.div
          className="space-y-6"
          variants={containerVariants}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-6 card-hover group"
              whileHover={{ x: 5 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {cert.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white mb-1">{cert.title}</h3>
                  <p className="text-blue-300 font-semibold text-sm mb-1">{cert.issuer}</p>
                  <p className="text-gray-400 text-sm mb-3">{cert.description}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-xs">{cert.year}</span>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors text-sm flex items-center gap-1 font-semibold"
                    >
                      View Certificate
                      <FaExternalLinkAlt size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
