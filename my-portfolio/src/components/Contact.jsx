// src/components/Contact.jsx
import React, { useState, useEffect, useRef } from 'react';

const Contact = ({ personalInfo }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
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

  const contactMethods = [
    {
      id: 'email',
      icon: '✉️',
      title: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      gradient: 'linear-gradient(135deg, #a78bfa, #c084fc)',
      description: 'Send me an email anytime'
    },
    {
      id: 'phone',
      icon: '📱',
      title: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      gradient: 'linear-gradient(135deg, #c084fc, #e879f9)',
      description: 'Give me a call'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      href: personalInfo.github,
      icon: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z",
      color: '#a78bfa'
    },
    {
      name: 'LinkedIn',
      href: personalInfo.linkedin,
      icon: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z",
      color: '#c084fc'
    }
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      style={{ 
        padding: '100px 0', 
        background: 'rgba(26, 26, 46, 0.3)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background decorations */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(167, 139, 250, 0.08) 0%, transparent 70%)',
        filter: 'blur(80px)',
        animation: 'pulse 8s ease-in-out infinite'
      }}/>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '5%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232, 121, 249, 0.06) 0%, transparent 70%)',
        filter: 'blur(90px)',
        animation: 'pulse 10s ease-in-out infinite reverse'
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
          Get In Touch
        </h2>
        
        <div style={{
          width: '80px',
          height: '4px',
          background: 'linear-gradient(90deg, #a78bfa, #e879f9)',
          margin: '0 auto 30px',
          borderRadius: '2px',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
        }}/>

        <p style={{
          textAlign: 'center',
          color: '#8892b0',
          fontSize: 'clamp(1.1rem, 1.8vw, 1.3rem)',
          marginBottom: '60px',
          maxWidth: '700px',
          margin: '0 auto 60px',
          lineHeight: '1.7',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.8s 0.4s'
        }}>
          I'm always interested in hearing about new projects and opportunities.
          Whether you have a question or just want to say hi, feel free to reach out!
        </p>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Contact Method Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            marginBottom: '50px'
          }}>
            {contactMethods.map((method, idx) => (
              <div 
                key={method.id}
                onMouseEnter={() => setHoveredCard(method.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ 
                  background: hoveredCard === method.id
                    ? 'rgba(16, 33, 62, 0.9)'
                    : 'rgba(16, 33, 62, 0.6)',
                  border: `1px solid ${hoveredCard === method.id ? 'rgba(167, 139, 250, 0.5)' : 'rgba(167, 139, 250, 0.2)'}`,
                  borderRadius: '24px',
                  padding: '40px',
                  textAlign: 'center',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  opacity: isVisible ? 1 : 0,
                  transform: hoveredCard === method.id
                    ? 'translateY(-15px) scale(1.05)'
                    : isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.95)',
                  transitionDelay: `${0.6 + idx * 0.2}s`,
                  boxShadow: hoveredCard === method.id 
                    ? '0 25px 60px rgba(167, 139, 250, 0.3)' 
                    : 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onClick={() => window.location.href = method.href}
              >
                {/* Top gradient bar */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '5px',
                  background: method.gradient,
                  opacity: hoveredCard === method.id ? 1 : 0.5,
                  transition: 'opacity 0.3s'
                }}/>

                {/* Glow effect */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: hoveredCard === method.id ? '150%' : '0%',
                  height: hoveredCard === method.id ? '150%' : '0%',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)`,
                  transition: 'all 0.5s',
                  pointerEvents: 'none'
                }}/>

                <div style={{ 
                  fontSize: '4rem',
                  marginBottom: '20px',
                  transform: hoveredCard === method.id ? 'scale(1.2) rotate(10deg)' : 'scale(1) rotate(0deg)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  filter: hoveredCard === method.id ? 'drop-shadow(0 0 20px rgba(167, 139, 250, 0.6))' : 'none'
                }}>
                  {method.icon}
                </div>
                
                <h5 style={{ 
                  color: '#fff',
                  fontSize: 'clamp(1.2rem, 2vw, 1.4rem)',
                  fontWeight: '800',
                  marginBottom: '10px',
                  textShadow: hoveredCard === method.id ? '0 0 20px rgba(167, 139, 250, 0.3)' : 'none'
                }}>
                  {method.title}
                </h5>
                
                <p style={{
                  color: '#8892b0',
                  fontSize: '0.9rem',
                  marginBottom: '15px'
                }}>
                  {method.description}
                </p>
                
                <a 
                  href={method.href}
                  style={{ 
                    color: '#64ffda', 
                    textDecoration: 'none',
                    fontSize: 'clamp(0.85rem, 1.5vw, 0.95rem)',
                    wordBreak: 'break-word',
                    fontWeight: '600',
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
                  {method.value}
                </a>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            marginBottom: '50px',
            flexWrap: 'wrap',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 1s'
          }}>
            <a 
              href={`mailto:${personalInfo.email}`} 
              style={{ 
                padding: '18px 40px',
                background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
                color: '#0a0a0a',
                textDecoration: 'none',
                borderRadius: '12px',
                fontWeight: '700',
                fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 10px 30px rgba(167, 139, 250, 0.3)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-5px) scale(1.05)';
                e.target.style.boxShadow = '0 15px 40px rgba(167, 139, 250, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 10px 30px rgba(167, 139, 250, 0.3)';
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>📧</span>
              Send Me an Email
            </a>
            
            <a 
              href={`tel:${personalInfo.phone}`} 
              style={{ 
                padding: '18px 40px',
                background: 'transparent',
                color: '#a78bfa',
                textDecoration: 'none',
                borderRadius: '12px',
                fontWeight: '700',
                fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                border: '2px solid #a78bfa',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(167, 139, 250, 0.1)';
                e.target.style.transform = 'translateY(-5px)';
                e.target.style.boxShadow = '0 10px 30px rgba(167, 139, 250, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>📞</span>
              Call Me
            </a>
          </div>

          {/* Social Links Section */}
          <div style={{
            textAlign: 'center',
            padding: '40px 0',
            borderTop: '1px solid rgba(167, 139, 250, 0.2)',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.8s 1.2s'
          }}>
            <p style={{ 
              color: '#ccd6f6',
              fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
              marginBottom: '30px',
              fontWeight: '600'
            }}>
              Connect with me on social media
            </p>
            
            <div style={{ 
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              flexWrap: 'wrap'
            }}>
              {socialLinks.map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={social.name}
                  style={{ 
                    width: '70px',
                    height: '70px',
                    borderRadius: '18px',
                    border: `2px solid ${social.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    background: `${social.color}10`,
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `linear-gradient(135deg, ${social.color}, ${social.color}dd)`;
                    e.currentTarget.style.transform = 'translateY(-10px) rotate(10deg) scale(1.1)';
                    e.currentTarget.style.boxShadow = `0 15px 40px ${social.color}60`;
                    e.currentTarget.querySelector('svg').style.fill = '#0a0a0a';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${social.color}10`;
                    e.currentTarget.style.transform = 'translateY(0) rotate(0deg) scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.querySelector('svg').style.fill = social.color;
                  }}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="32" 
                    height="32" 
                    fill={social.color} 
                    viewBox="0 0 16 16"
                    style={{ transition: 'fill 0.3s', position: 'relative', zIndex: 1 }}
                  >
                    <path d={social.icon}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(1); 
          }
          50% { 
            opacity: 0.6; 
            transform: scale(1.15); 
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;