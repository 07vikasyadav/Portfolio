import { useState } from 'react';
import {
  FaHome,
  FaUser,
  FaBriefcase,
  FaMicroscope,
  FaGraduationCap,
  FaStar,
  FaClipboardList,
  FaPhone,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeItem, setActiveItem] = useState(2);

  const menuItems = [
    { icon: FaHome, label: 'Home', color: '#EF4444' },
    { icon: FaUser, label: 'About', color: '#A855F7' },
    { icon: FaBriefcase, label: 'Work Experience', color: '#FBBF24' },
    { icon: FaMicroscope, label: 'Tech Stack', color: '#FB923C' },
    { icon: FaGraduationCap, label: 'Education', color: '#F87171' },
    { icon: FaStar, label: 'Certificates', color: '#FBBF24' },
    { icon: FaClipboardList, label: 'Projects', color: '#3B82F6' },
    { icon: FaPhone, label: 'Contact', color: '#FB923C' },
  ];

  return (
    <aside 
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        width: isOpen ? '240px' : '100px',
        backgroundColor: '#0f172a',
        borderRight: '1px solid rgba(168, 85, 247, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '1.5rem 0.75rem',
        overflow: 'hidden',
        transition: 'width 0.4s ease-out',
        zIndex: 40
      }}
    >
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Top Spacer */}
      <div style={{ height: '1.5rem' }}></div>

      {/* Profile Section */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '2rem',
        opacity: isOpen ? 1 : 0,
        transition: 'opacity 0.3s'
      }}>
        {/* Profile Image with Border */}
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          border: '2px solid #ccff00',
          backgroundColor: '#1e293b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1rem',
          fontSize: '2.5rem',
          overflow: 'hidden'
        }}>
          <img
            src="/vikas.jpg"
            alt="Vikas Yadav"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
            onError={(e) => {
              e.target.style.display = 'none';
              if (e.target.nextElementSibling) {
                e.target.nextElementSibling.style.display = 'flex';
              }
            }}
          />
          <div style={{
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            fontSize: '2.5rem'
          }}>
            👨‍💻
          </div>
        </div>
        
        {/* Name */}
        <h2 style={{
          fontSize: '1.125rem',
          fontWeight: 'bold',
          color: 'white',
          textAlign: 'center'
        }}>
          Vikas Yadav
        </h2>
      </div>

      {/* Menu Items */}
      <nav style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        width: '100%',
        paddingLeft: '0.75rem',
        paddingRight: '0.75rem',
        overflowY: 'auto',
        overflowX: 'hidden'
      }} className="scrollbar-hide">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = index === activeItem;

          return (
            <a
              key={index}
              href={`#${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveItem(index)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem',
                borderRadius: '0.75rem',
                backgroundColor: isActive ? 'rgba(251, 191, 36, 0.1)' : 'transparent',
                color: isActive ? '#FBBF24' : '#d1d5db',
                textDecoration: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontSize: '0.875rem',
                fontWeight: '500',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.target.style.backgroundColor = 'rgba(51, 65, 85, 0.5)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.target.style.backgroundColor = 'transparent';
              }}
            >
              <Icon size={24} style={{ color: isActive ? '#FBBF24' : item.color, minWidth: '24px' }} />
              {isOpen && <span>{item.label}</span>}
            </a>
          );
        })}
      </nav>

      {/* Bottom Spacer */}
      <div style={{ height: '1.5rem' }}></div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          marginBottom: '1.5rem',
          backgroundColor: '#7e22ce',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s',
          fontSize: '1.125rem'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#a855f7';
          e.target.style.boxShadow = '0 0 20px rgba(168, 85, 247, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#7e22ce';
          e.target.style.boxShadow = 'none';
        }}
      >
        {isOpen ? <FaChevronLeft size={18} /> : <FaChevronRight size={18} />}
      </button>
    </aside>
  );
}
