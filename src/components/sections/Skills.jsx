import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCode,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaTools,
  FaBrain,
} from 'react-icons/fa';

export default function Skills() {
  const [showAll, setShowAll] = useState(false);

  const skills = [
    {
      category: 'Languages',
      icon: FaCode,
      items: ['C', 'C++', 'Python', 'JavaScript'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      category: 'Frontend',
      icon: FaReact,
      items: ['HTML', 'CSS', 'ReactJS', 'Tailwind CSS'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      category: 'Backend',
      icon: FaNodeJs,
      items: ['NodeJS', 'ExpressJS', 'Flask', 'REST APIs'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      category: 'Databases',
      icon: FaDatabase,
      items: ['MongoDB', 'MySQL', 'SQLite', 'Redis'],
      color: 'from-yellow-500 to-orange-500',
    },
    {
      category: 'Tools & Platforms',
      icon: FaTools,
      items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Cursor', 'Netlify', 'Jira'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      category: 'Core Concepts',
      icon: FaBrain,
      items: ['OOP', 'DBMS', 'Data Structures', 'Algorithms', 'SDLC'],
      color: 'from-red-500 to-pink-500',
    },
  ];

  const displayedSkills = showAll ? skills : skills.slice(0, 4);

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
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="skills" className="section-padding">
      <motion.div
        className="container-custom"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Tech Stack</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          {displayedSkills.map((skillGroup, index) => {
            const Icon = skillGroup.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 card-hover group"
                whileHover={{ y: -5 }}
              >
                <div className={`inline-block p-3 bg-gradient-to-br ${skillGroup.color} rounded-lg mb-4 group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm text-blue-200 hover:bg-blue-500/30 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Load More Button */}
        <motion.div variants={itemVariants} className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 border-2 border-blue-500 rounded-lg font-semibold hover:bg-blue-500/10 transition-all duration-300"
          >
            {showAll ? 'Show Less' : 'Load More'}
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
