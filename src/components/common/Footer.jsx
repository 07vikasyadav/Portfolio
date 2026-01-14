import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900/50 border-t border-blue-500/20 py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © {currentYear} Vikas Yadav. All rights reserved.
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="mailto:vikasyadav44256@gmail.com"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="Email"
            >
              <FaEnvelope size={20} />
            </a>
            <a
              href="tel:+919372858103"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="Phone"
            >
              <FaPhone size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
