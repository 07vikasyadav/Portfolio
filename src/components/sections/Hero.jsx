import { motion } from 'framer-motion';
import { FaArrowDown, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1rem',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0f172a'
      }}
    >
      {/* Animated background elements */}
      <div style={{
        position: 'absolute',
        top: '5rem',
        right: '2.5rem',
        width: '288px',
        height: '288px',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderRadius: '50%',
        filter: 'blur(3rem)',
        opacity: 0.5
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '5rem',
        left: '2.5rem',
        width: '288px',
        height: '288px',
        backgroundColor: 'rgba(168, 85, 247, 0.2)',
        borderRadius: '50%',
        filter: 'blur(3rem)',
        opacity: 0.5
      }}></div>

      <motion.div
        style={{
          maxWidth: '56rem',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10
        }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
          {/* Main Hero Content */}
          <motion.div style={{ textAlign: 'center', maxWidth: '42rem' }}>
            <motion.h1
              variants={itemVariants}
              style={{
                fontSize: 'clamp(2.5rem, 10vw, 4rem)',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                background: 'linear-gradient(to right, #60a5fa, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              I'm Vikas Yadav
            </motion.h1>

            <motion.h2 variants={itemVariants} style={{
              fontSize: '1.5rem',
              color: '#93c5fd',
              fontWeight: '600',
              marginBottom: '2.5rem'
            }}>
              Software Engineer | Full Stack Developer | AI Automation Enthusiast
            </motion.h2>

            <motion.div
              variants={itemVariants}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                justifyContent: 'center',
                marginBottom: '2rem'
              }}
            >
              <a
                href="#contact"
                style={{
                  padding: '1rem 2.5rem',
                  background: 'linear-gradient(to right, #3b82f6, #7c3aed)',
                  borderRadius: '9999px',
                  fontWeight: 'bold',
                  fontSize: '1.125rem',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  textDecoration: 'none',
                  color: 'white',
                  display: 'inline-block',
                  transition: 'all 0.3s',
                  boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
                }}
              >
                HIRE ME
              </a>
              <a
                href="/Vikas-Yadav-Resume.pdf"
                download="Vikas-Yadav-Resume.pdf"
                style={{
                  padding: '1rem 2.5rem',
                  background: 'linear-gradient(to right, #3b82f6, #7c3aed)',
                  borderRadius: '9999px',
                  fontWeight: 'bold',
                  fontSize: '1.125rem',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  textDecoration: 'none',
                  color: 'white',
                  display: 'inline-block',
                  transition: 'all 0.3s',
                  boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)'
                }}
              >
                GET RESUME
              
              </a>
            </motion.div>

            <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '0.75rem',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '0.5rem',
                  transition: 'all 0.3s'
                }}
              >
                <FaGithub size={20} style={{ color: '#60a5fa' }} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '0.75rem',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '0.5rem',
                  transition: 'all 0.3s'
                }}
              >
                <FaLinkedin size={20} style={{ color: '#60a5fa' }} />
              </a>
              <a
                href="mailto:vikasyadav44256@gmail.com"
                style={{
                  padding: '0.75rem',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '0.5rem',
                  transition: 'all 0.3s'
                }}
              >
                <FaEnvelope size={20} style={{ color: '#60a5fa' }} />
              </a>
            </motion.div>
          </motion.div>


        </div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '3rem'
          }}
        >
          <a href="#about" style={{ color: '#60a5fa', textDecoration: 'none', transition: 'color 0.3s' }}>
            <FaArrowDown size={28} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
