// src/components/About.jsx
import React, { useState, useEffect, useRef } from 'react';

const About = ({ personalInfo }) => {
  const [isVisible, setIsVisible] = useState(false);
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

  const stats = [
    { label: 'Projects Completed', value: '15+', icon: '🚀' },
    { label: 'Technologies', value: '20+', icon: '💻' },
    { label: 'Years Experience', value: '3+', icon: '⭐' },
    { label: 'Happy Clients', value: '10+', icon: '😊' }
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      style={{ 
        padding: '100px 0', 
        background: 'rgba(26, 26, 46, 0.3)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-5%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(167, 139, 250, 0.1) 0%, transparent 70%)',
        filter: 'blur(60px)',
        animation: 'pulse 4s ease-in-out infinite'
      }}/>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '-10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232, 121, 249, 0.08) 0%, transparent 70%)',
        filter: 'blur(80px)',
        animation: 'pulse 5s ease-in-out infinite reverse'
      }}/>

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
          About Me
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

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          {/* Main About Card */}
          <div 
            style={{ 
              gridColumn: 'span 1',
              background: 'rgba(16, 33, 62, 0.6)', 
              border: '1px solid rgba(167, 139, 250, 0.2)',
              borderRadius: '24px',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              padding: '40px',
              transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.95)',
              transitionDelay: '0.3s',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(167, 139, 250, 0.3)';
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
              background: 'linear-gradient(90deg, #a78bfa, #c084fc, #e879f9)',
              opacity: 0.8
            }}/>
            
            <div style={{
              fontSize: '3rem',
              marginBottom: '20px',
              textAlign: 'center'
            }}>
              👨‍💻
            </div>

            <p style={{ 
              color: '#ccd6f6', 
              lineHeight: '1.8',
              fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
              marginBottom: '30px',
              textAlign: 'justify'
            }}>
              I am a passionate and dedicated full-stack developer, currently pursuing my Master of Computer 
              Applications (MCA) at Lovely Professional University. I have strong fundamentals in programming 
              and specialize in both front-end and back-end development, with a keen interest in AI-driven 
              health applications and IoT-based innovative solutions. I love solving problems creatively and 
              using technology to build impactful projects that make a real difference.
            </p>

            <div style={{
              width: '100%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.3), transparent)',
              margin: '30px 0'
            }}/>

            {/* Contact Info Grid */}
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '25px'
            }}>
              <div style={{ 
                padding: '20px',
                background: 'rgba(167, 139, 250, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(167, 139, 250, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.1)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <div style={{ 
                  color: '#a78bfa', 
                  fontWeight: '700',
                  marginBottom: '10px',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>📍</span>
                  Location
                </div>
                <div style={{ color: '#ccd6f6', fontSize: '0.95rem' }}>
                  Gorakhpur, Uttar Pradesh, India
                </div>
              </div>

              <div style={{ 
                padding: '20px',
                background: 'rgba(167, 139, 250, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(167, 139, 250, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.1)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <div style={{ 
                  color: '#a78bfa', 
                  fontWeight: '700',
                  marginBottom: '10px',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>✉️</span>
                  Email
                </div>
                <a 
                  href={`mailto:${personalInfo.email}`} 
                  style={{ 
                    color: '#64ffda', 
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    wordBreak: 'break-word',
                    transition: 'color 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#a78bfa';
                    e.target.style.textDecoration = 'underline';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#64ffda';
                    e.target.style.textDecoration = 'none';
                  }}
                >
                  {personalInfo.email}
                </a>
              </div>

              <div style={{ 
                padding: '20px',
                background: 'rgba(167, 139, 250, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(167, 139, 250, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.1)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <div style={{ 
                  color: '#a78bfa', 
                  fontWeight: '700',
                  marginBottom: '10px',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>📱</span>
                  Phone
                </div>
                <a 
                  href={`tel:${personalInfo.phone}`} 
                  style={{ 
                    color: '#64ffda', 
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    transition: 'color 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#a78bfa';
                    e.target.style.textDecoration = 'underline';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#64ffda';
                    e.target.style.textDecoration = 'none';
                  }}
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div style={{ 
                padding: '20px',
                background: 'rgba(167, 139, 250, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(167, 139, 250, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.1)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <div style={{ 
                  color: '#a78bfa', 
                  fontWeight: '700',
                  marginBottom: '10px',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>🎓</span>
                  Education
                </div>
                <div style={{ color: '#ccd6f6', fontSize: '0.95rem' }}>
                  MCA @ Lovely Professional University
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '30px'
        }}>
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              style={{
                background: 'rgba(16, 33, 62, 0.6)',
                borderRadius: '20px',
                padding: '30px',
                textAlign: 'center',
                border: '1px solid rgba(167, 139, 250, 0.2)',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
                transitionDelay: `${0.5 + idx * 0.1}s`,
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(167, 139, 250, 0.3)';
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
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(167, 139, 250, 0.1) 0%, transparent 70%)',
                opacity: 0,
                transition: 'opacity 0.3s'
              }}
              className="stat-glow"/>
              
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>
                {stat.icon}
              </div>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #a78bfa, #e879f9)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '10px'
              }}>
                {stat.value}
              </div>
              <div style={{
                color: '#8892b0',
                fontSize: '0.9rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
      `}</style>
    </section>
  );
};

export default About;