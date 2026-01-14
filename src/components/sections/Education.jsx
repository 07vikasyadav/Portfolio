import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

export default function Education() {
  const education = [
    {
      degree: 'B.Sc. Computer Science',
      institution: 'Bhavan\'s College, Andheri, Mumbai',
      duration: '2023 – 2026 (Pursuing)',
      status: 'Currently Enrolled',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      degree: 'HSC',
      institution: 'Sanskardham College of Science, Goregaon, Mumbai',
      duration: '2021',
      status: '76.80%',
      color: 'from-purple-500 to-pink-500',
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
    <section id="education" className="section-padding">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <motion.div className="space-y-8" variants={containerVariants}>
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-8 card-hover"
              whileHover={{ y: -5 }}
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className={`hidden md:flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-br ${edu.color} flex-shrink-0`}>
                  <FaGraduationCap className="text-white text-2xl" />
                </div>

                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-blue-300 font-semibold mb-1">{edu.institution}</p>
                  <p className="text-gray-400 text-sm mb-3">{edu.duration}</p>
                  <div className="inline-block px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm text-blue-200">
                    {edu.status}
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
