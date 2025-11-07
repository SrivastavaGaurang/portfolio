// src/components/Skills.jsx
import React, { useState, useEffect, useRef } from 'react';

const Skills = ({ technicalSkills }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);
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

  const categoryConfig = {
    programming: { icon: '💻', gradient: 'linear-gradient(135deg, #a78bfa, #c084fc)', color: '#a78bfa' },
    frontend: { icon: '🎨', gradient: 'linear-gradient(135deg, #c084fc, #e879f9)', color: '#c084fc' },
    backend: { icon: '⚙️', gradient: 'linear-gradient(135deg, #e879f9, #a78bfa)', color: '#e879f9' },
    tools: { icon: '🛠️', gradient: 'linear-gradient(135deg, #a78bfa, #c084fc)', color: '#a78bfa' },
    aiml: { icon: '🤖', gradient: 'linear-gradient(135deg, #c084fc, #e879f9)', color: '#c084fc' },
    devops: { icon: '🚀', gradient: 'linear-gradient(135deg, #e879f9, #a78bfa)', color: '#e879f9' }
  };

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      style={{ 
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Animated background shapes */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '5%',
        width: '200px',
        height: '200px',
        borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
        background: 'rgba(167, 139, 250, 0.05)',
        filter: 'blur(60px)',
        animation: 'float 8s ease-in-out infinite'
      }}/>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '300px',
        height: '300px',
        borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
        background: 'rgba(232, 121, 249, 0.05)',
        filter: 'blur(80px)',
        animation: 'float 10s ease-in-out infinite reverse'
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
          Technical Skills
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px',
          perspective: '1000px'
        }}>
          {Object.entries(technicalSkills).map(([category, skills], index) => {
            const config = categoryConfig[category];
            return (
              <div 
                key={category}
                onMouseEnter={() => setHoveredCategory(category)}
                onMouseLeave={() => setHoveredCategory(null)}
                style={{ 
                  background: hoveredCategory === category 
                    ? 'rgba(16, 33, 62, 0.8)' 
                    : 'rgba(16, 33, 62, 0.6)', 
                  border: `1px solid ${hoveredCategory === category ? config.color : 'rgba(167, 139, 250, 0.2)'}`,
                  borderRadius: '24px',
                  padding: '35px',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  opacity: isVisible ? 1 : 0,
                  transform: hoveredCategory === category
                    ? 'translateY(-15px) rotateX(5deg) scale(1.03)'
                    : isVisible ? 'translateY(0) rotateX(0deg) scale(1)' : 'translateY(50px) rotateX(0deg) scale(0.9)',
                  transitionDelay: `${index * 0.1}s`,
                  boxShadow: hoveredCategory === category 
                    ? `0 20px 60px ${config.color}40` 
                    : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
              >
                {/* Animated gradient overlay */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: config.gradient,
                  opacity: hoveredCategory === category ? 1 : 0.5,
                  transition: 'opacity 0.3s'
                }}/>

                {/* Glow effect on hover */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: hoveredCategory === category ? '120%' : '0%',
                  height: hoveredCategory === category ? '120%' : '0%',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${config.color}20 0%, transparent 70%)`,
                  transition: 'all 0.5s',
                  pointerEvents: 'none'
                }}/>
                
                {/* Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '25px',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <div style={{
                    fontSize: '3rem',
                    marginRight: '15px',
                    transform: hoveredCategory === category ? 'scale(1.2) rotate(10deg)' : 'scale(1) rotate(0deg)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    filter: hoveredCategory === category ? 'drop-shadow(0 0 20px rgba(167, 139, 250, 0.5))' : 'none'
                  }}>
                    {config.icon}
                  </div>
                  <h5 
                    style={{ 
                      color: config.color,
                      textTransform: 'uppercase',
                      letterSpacing: '2px',
                      fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                      fontWeight: '800',
                      margin: 0,
                      textShadow: hoveredCategory === category ? `0 0 20px ${config.color}` : 'none',
                      transition: 'text-shadow 0.3s'
                    }}
                  >
                    {category}
                  </h5>
                </div>

                {/* Skill Tags */}
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: '12px',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 1
                }}>
                  {skills.map((skill, idx) => (
                    <span 
                      key={idx} 
                      style={{ 
                        background: hoveredCategory === category 
                          ? config.gradient
                          : 'rgba(167, 139, 250, 0.15)',
                        color: hoveredCategory === category ? '#0a0a0a' : config.color,
                        border: `1px solid ${hoveredCategory === category ? 'transparent' : config.color}`,
                        padding: '10px 18px',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        borderRadius: '12px',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: hoveredCategory === category 
                          ? '0 5px 15px rgba(0, 0, 0, 0.3)' 
                          : 'none',
                        transform: hoveredCategory === category ? 'translateY(0)' : 'translateY(0)',
                        animation: isVisible ? `fadeInUp 0.5s ease-out ${(index * 0.1) + (idx * 0.05)}s backwards` : 'none'
                      }}
                      onMouseEnter={(e) => {
                        if (hoveredCategory === category) return;
                        e.target.style.background = config.gradient;
                        e.target.style.color = '#0a0a0a';
                        e.target.style.transform = 'translateY(-3px) scale(1.05)';
                        e.target.style.boxShadow = `0 8px 20px ${config.color}40`;
                      }}
                      onMouseLeave={(e) => {
                        if (hoveredCategory === category) return;
                        e.target.style.background = 'rgba(167, 139, 250, 0.15)';
                        e.target.style.color = config.color;
                        e.target.style.transform = 'translateY(0) scale(1)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{
                        position: 'absolute',
                        top: '-50%',
                        left: '-50%',
                        width: '200%',
                        height: '200%',
                        background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
                        transform: 'translateX(-100%)',
                        transition: 'transform 0.6s'
                      }}
                      className="shimmer"/>
                      <span style={{ position: 'relative', zIndex: 1 }}>{skill}</span>
                    </span>
                  ))}
                </div>

                {/* Skill count badge */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '35px',
                  height: '35px',
                  borderRadius: '50%',
                  background: hoveredCategory === category ? config.gradient : 'rgba(167, 139, 250, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  color: hoveredCategory === category ? '#0a0a0a' : config.color,
                  transition: 'all 0.3s',
                  boxShadow: hoveredCategory === category ? `0 5px 20px ${config.color}60` : 'none'
                }}>
                  {skills.length}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(20px, -20px) rotate(5deg); }
          50% { transform: translate(0, -40px) rotate(0deg); }
          75% { transform: translate(-20px, -20px) rotate(-5deg); }
        }

        [style*="shimmer"]:hover .shimmer {
          transform: translateX(100%) !important;
        }
      `}</style>
    </section>
  );
};

export default Skills;