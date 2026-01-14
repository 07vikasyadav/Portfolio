import { motion } from 'framer-motion';

export default function About() {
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
    <section id="about" className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 items-start md:items-center">
          {/* Left - Profile Photo */}
          <motion.div variants={itemVariants} className="flex justify-center md:justify-start order-first md:order-1">
            <div className="w-48 h-64 md:w-56 md:h-72 rounded-2xl border-4 border-white bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center overflow-hidden flex-shrink-0">
              <img 
                src="/vikas.jpg" 
                alt="Vikas Yadav" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="text-5xl md:text-6xl hidden items-center justify-center w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                👨‍💻
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-2 order-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-300 mb-4 md:mb-6">About Me</h2>
            
            <p className="text-gray-300 text-sm md:text-base lg:text-lg leading-relaxed mb-3 md:mb-4">
              Hello! I'm <span className="text-red-500 font-bold">Vikas Yadav</span>, an Entry-level Software Engineer with hands-on experience in full-stack development, backend systems, and AI automation. Skilled in building real-time applications, AI agents, and scalable web platforms using Node.js, React, Python, MongoDB, Redis, and REST APIs.
            </p>
            
            <p className="text-gray-300 text-sm md:text-base lg:text-lg leading-relaxed">
              Experienced in authentication, API integration, database design, and performance optimization. My passion lies in creating efficient, scalable solutions that solve real-world problems. I'm always eager to learn new technologies and best practices in software engineering.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { number: '10+', label: 'Projects Completed' },
            { number: '2+', label: 'Years Learning' },
            { number: '4K+', label: 'Hours Coding' },
            { number: '5+', label: 'Tech Stack' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-6 text-center card-hover"
              whileHover={{ y: -5 }}
            >
              <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.number}</p>
              <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
