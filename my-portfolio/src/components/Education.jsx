// src/components/Education.jsx
import React, { useState, useEffect, useRef } from 'react';

const Education = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('education');
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const education = [
    {
      degree: "Master of Computer Applications",
      institution: "Lovely Professional University",
      location: "Phagwara, IN",
      cgpa: "In Progress",
      type: "Master",
      icon: "🎓"
    },
    {
      degree: "Bachelor In Computer Application",
      institution: "Lovely Professional University",
      location: "Phagwara, IN",
      cgpa: "6.8",
      type: "Bachelor",
      icon: "🎯"
    },
    {
      degree: "Higher Secondary",
      institution: "Navals Academy",
      location: "Gorakhpur",
      cgpa: "6",
      type: "Higher Secondary",
      icon: "📚"
    },
    {
      degree: "Secondary",
      institution: "Navals Academy",
      location: "Gorakhpur",
      cgpa: "7",
      type: "Secondary",
      icon: "📖"
    }
  ];

  const certifications = [
    {
      title: "Introduction to Front-End Development",
      issuer: "Coursera",
      date: "July 30, 2023",
      icon: "🎨"
    },
    {
      title: "Interfacing with the Arduino",
      issuer: "Coursera",
      date: "Nov 29, 2023",
      icon: "⚡"
    },
    {
      title: "Introduction to Generative AI",
      issuer: "Google",
      date: "Jan 26, 2024",
      icon: "🤖"
    }
  ];

  const activities = [
    {
      title: "CTF Competition Participant",
      date: "January 2023",
      description: "Participated in Capture The Flag cybersecurity competition, enhancing practical security and problem-solving skills",
      icon: "🛡️"
    },
    {
      title: "One World Event Participant",
      date: "April 2023",
      description: "Engaged in cultural exchange and global awareness initiatives, fostering cross-cultural understanding",
      icon: "🌍"
    },
    {
      title: "Google Developer Student Club",
      date: "April 2024",
      description: "Active member of Google Developer Student Club at Punjab chapter, collaborating on innovative tech projects",
      icon: "👥"
    }
  ];

  const tabs = [
    { id: 'education', label: '🎓 Education', icon: '🎓' },
    { id: 'certifications', label: '🏆 Certifications', icon: '🏆' },
    { id: 'activities', label: '🌟 Activities', icon: '🌟' }
  ];

  return (
    <section 
      id="education" 
      ref={sectionRef}
      style={{ 
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px', position: 'relative', zIndex: 1 }}>
        <h2 
          style={{ 
            textAlign: 'center', 
            marginBottom: '20px',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #a78bfa 0%, #e879f9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          Education & Achievements
        </h2>
        
        <div style={{
          width: '80px',
          height: '4px',
          background: 'linear-gradient(90deg, #a78bfa, #e879f9)',
          margin: '0 auto 60px',
          borderRadius: '2px',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
        }}/>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          marginBottom: '50px',
          flexWrap: 'wrap',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.4s'
        }}>
          {tabs.map((tab, idx) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '14px 30px',
                background: activeTab === tab.id 
                  ? 'linear-gradient(135deg, #a78bfa, #c084fc)' 
                  : 'rgba(167, 139, 250, 0.1)',
                border: `2px solid ${activeTab === tab.id ? 'transparent' : 'rgba(167, 139, 250, 0.3)'}`,
                borderRadius: '12px',
                color: activeTab === tab.id ? '#0a0a0a' : '#a78bfa',
                fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: activeTab === tab.id ? '0 10px 30px rgba(167, 139, 250, 0.4)' : 'none',
                transform: activeTab === tab.id ? 'translateY(-3px)' : 'translateY(0)'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.background = 'rgba(167, 139, 250, 0.2)';
                  e.target.style.transform = 'translateY(-3px)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.background = 'rgba(167, 139, 250, 0.1)';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Education Content */}
        {activeTab === 'education' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {education.map((edu, idx) => (
              <div 
                key={idx}
                style={{ 
                  background: 'rgba(16, 33, 62, 0.6)', 
                  border: '1px solid rgba(167, 139, 250, 0.2)',
                  borderRadius: '24px',
                  padding: '35px',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.95)',
                  transitionDelay: `${0.6 + idx * 0.1}s`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-15px) scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 20px 50px rgba(167, 139, 250, 0.3)';
                  e.currentTarget.style.borderColor = 'rgba(167, 139, 250, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(167, 139, 250, 0.2)';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #a78bfa, #c084fc)',
                }}/>
                
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{ fontSize: '4rem', marginBottom: '10px' }}>
                    {edu.icon}
                  </div>
                  <div style={{
                    display: 'inline-block',
                    padding: '8px 20px',
                    background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
                    borderRadius: '20px',
                    color: '#0a0a0a',
                    fontSize: '1rem',
                    fontWeight: '700'
                  }}>
                    {edu.cgpa === "In Progress" ? "In Progress" : `CGPA: ${edu.cgpa}`}
                  </div>
                </div>

                <h5 style={{ 
                  color: '#fff',
                  textAlign: 'center',
                  fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
                  fontWeight: '700',
                  marginBottom: '15px',
                  lineHeight: '1.4'
                }}>
                  {edu.degree}
                </h5>
                
                <p style={{ 
                  textAlign: 'center',
                  color: '#ccd6f6',
                  fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
                  fontWeight: '600',
                  marginBottom: '10px'
                }}>
                  {edu.institution}
                </p>
                
                <p style={{ 
                  textAlign: 'center',
                  color: '#64ffda',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}>
                  <span>📍</span> {edu.location}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Certifications Content */}
        {activeTab === 'certifications' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '25px'
          }}>
            {certifications.map((cert, idx) => (
              <div 
                key={idx}
                style={{ 
                  background: 'rgba(16, 33, 62, 0.6)', 
                  border: '1px solid rgba(100, 255, 218, 0.2)',
                  borderRadius: '20px',
                  padding: '30px',
                  textAlign: 'center',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1)' : 'scale(0.9)',
                  transitionDelay: `${0.6 + idx * 0.1}s`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05) rotate(2deg)';
                  e.currentTarget.style.borderColor = '#64ffda';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(100, 255, 218, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                  e.currentTarget.style.borderColor = 'rgba(100, 255, 218, 0.2)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '15px' }}>
                  {cert.icon}
                </div>
                <h6 style={{ 
                  color: '#fff',
                  fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                  fontWeight: '700',
                  marginBottom: '12px',
                  lineHeight: '1.4'
                }}>
                  {cert.title}
                </h6>
                <p style={{ 
                  color: '#64ffda',
                  fontWeight: '600',
                  marginBottom: '8px',
                  fontSize: '1rem'
                }}>
                  {cert.issuer}
                </p>
                <p style={{ 
                  color: '#8892b0',
                  fontSize: '0.85rem'
                }}>
                  {cert.date}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Activities Content */}
        {activeTab === 'activities' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '25px'
          }}>
            {activities.map((activity, idx) => (
              <div 
                key={idx}
                style={{ 
                  background: 'rgba(16, 33, 62, 0.6)', 
                  border: '1px solid rgba(167, 139, 250, 0.2)',
                  borderRadius: '20px',
                  padding: '30px',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  transitionDelay: `${0.6 + idx * 0.1}s`,
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(167, 139, 250, 0.25)';
                  e.currentTarget.style.borderColor = 'rgba(167, 139, 250, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(167, 139, 250, 0.2)';
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '15px',
                  marginBottom: '15px'
                }}>
                  <div style={{
                    fontSize: '2rem',
                    flexShrink: 0
                  }}>
                    {activity.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h6 style={{ 
                      color: '#fff',
                      fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
                      fontWeight: '700',
                      marginBottom: '8px',
                      lineHeight: '1.3'
                    }}>
                      {activity.title}
                    </h6>
                    <span style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      background: 'rgba(167, 139, 250, 0.15)',
                      borderRadius: '12px',
                      color: '#a78bfa',
                      fontSize: '0.75rem',
                      fontWeight: '600'
                    }}>
                      {activity.date}
                    </span>
                  </div>
                </div>
                <p style={{ 
                  color: '#8892b0',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                  marginLeft: '50px'
                }}>
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Education;