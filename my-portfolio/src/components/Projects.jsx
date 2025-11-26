// src/components/Projects.jsx
import React, { useState, useEffect, useRef } from 'react';

const Projects = ({ projects }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [visibleCount, setVisibleCount] = useState(3);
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

  const projectIcons = ['🏥', '🛡️', '📊', '🚪', '💪', '📝', '🏠'];

  // Show projects based on visibleCount
  const displayedProjects = projects.slice(0, visibleCount);
  const hasMoreProjects = visibleCount < projects.length;

  const handleViewMore = () => {
    setVisibleCount(prevCount => Math.min(prevCount + 3, projects.length));
  };

  const handleShowLess = () => {
    setVisibleCount(3);
    // Smooth scroll to projects section
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      style={{ 
        padding: '100px 0', 
        background: 'rgba(26, 26, 46, 0.3)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Animated background elements */}
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '10%',
        width: '250px',
        height: '250px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(167, 139, 250, 0.1) 0%, transparent 70%)',
        filter: 'blur(70px)',
        animation: 'pulse 6s ease-in-out infinite'
      }}/>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '5%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232, 121, 249, 0.08) 0%, transparent 70%)',
        filter: 'blur(90px)',
        animation: 'pulse 7s ease-in-out infinite reverse'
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
          Featured Projects
        </h2>
        
        <div style={{
          width: '80px',
          height: '4px',
          background: 'linear-gradient(90deg, #a78bfa, #e879f9)',
          margin: '0 auto 20px',
          borderRadius: '2px',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
        }}/>

        <p style={{
          textAlign: 'center',
          color: '#8892b0',
          fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
          marginBottom: '60px',
          maxWidth: '700px',
          margin: '0 auto 60px',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.8s 0.4s'
        }}>
          Explore my latest work featuring innovative solutions and cutting-edge technologies
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px'
        }}>
          {displayedProjects.map((project, idx) => (
            <div 
              key={project.id}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
              style={{ 
                background: activeProject === project.id 
                  ? 'rgba(16, 33, 62, 0.9)' 
                  : 'rgba(16, 33, 62, 0.6)', 
                border: `1px solid ${activeProject === project.id ? 'rgba(167, 139, 250, 0.5)' : 'rgba(167, 139, 250, 0.2)'}`,
                borderRadius: '24px',
                overflow: 'hidden',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                opacity: isVisible ? 1 : 0,
                transform: activeProject === project.id
                  ? 'translateY(-20px) scale(1.03)'
                  : isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.95)',
                transitionDelay: `${idx * 0.15}s`,
                boxShadow: activeProject === project.id 
                  ? '0 25px 60px rgba(167, 139, 250, 0.3)' 
                  : 'none',
                position: 'relative',
                cursor: 'pointer'
              }}
            >
              {/* Top gradient bar */}
              <div style={{
                height: '6px',
                background: `linear-gradient(90deg, #a78bfa, #c084fc, #e879f9)`,
                opacity: activeProject === project.id ? 1 : 0.5,
                transition: 'opacity 0.3s'
              }}/>

              {/* Project Icon/Number */}
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                transform: activeProject === project.id ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0deg)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: activeProject === project.id 
                  ? '0 10px 30px rgba(167, 139, 250, 0.5)' 
                  : '0 5px 15px rgba(167, 139, 250, 0.3)',
                zIndex: 2
              }}>
                {projectIcons[idx % projectIcons.length]}
              </div>

              <div style={{ padding: '35px' }}>
                {/* Header */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '6px 16px',
                    background: 'rgba(167, 139, 250, 0.15)',
                    border: '1px solid rgba(167, 139, 250, 0.3)',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    color: '#a78bfa',
                    marginBottom: '15px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    {project.date}
                  </div>

                  <h5 style={{ 
                    color: '#fff',
                    fontSize: 'clamp(1.3rem, 2vw, 1.6rem)',
                    fontWeight: '800',
                    marginBottom: '8px',
                    lineHeight: '1.3',
                    textShadow: activeProject === project.id ? '0 0 20px rgba(167, 139, 250, 0.3)' : 'none',
                    transition: 'text-shadow 0.3s'
                  }}>
                    {project.title}
                  </h5>
                  
                  <h6 style={{ 
                    color: '#c084fc',
                    fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
                    fontWeight: '600',
                    marginBottom: '20px'
                  }}>
                    {project.subtitle}
                  </h6>
                </div>

                {/* Description */}
                <p style={{ 
                  color: '#8892b0', 
                  lineHeight: '1.7',
                  fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
                  marginBottom: '25px',
                  minHeight: '80px'
                }}>
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  paddingTop: '20px',
                  borderTop: '1px solid rgba(167, 139, 250, 0.1)'
                }}>
                  {project.technologies.map((tech, techIdx) => (
                    <span 
                      key={techIdx} 
                      style={{ 
                        background: activeProject === project.id 
                          ? 'rgba(167, 139, 250, 0.2)' 
                          : 'rgba(167, 139, 250, 0.1)',
                        color: '#64ffda',
                        border: `1px solid ${activeProject === project.id ? 'rgba(100, 255, 218, 0.4)' : 'rgba(100, 255, 218, 0.2)'}`,
                        padding: '8px 14px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        borderRadius: '10px',
                        transition: 'all 0.3s',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'rgba(100, 255, 218, 0.2)';
                        e.target.style.borderColor = '#64ffda';
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 5px 15px rgba(100, 255, 218, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = activeProject === project.id 
                          ? 'rgba(167, 139, 250, 0.2)' 
                          : 'rgba(167, 139, 250, 0.1)';
                        e.target.style.borderColor = activeProject === project.id 
                          ? 'rgba(100, 255, 218, 0.4)' 
                          : 'rgba(100, 255, 218, 0.2)';
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover indicator */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #a78bfa, #c084fc, #e879f9)',
                transform: activeProject === project.id ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: 'left',
                transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
              }}/>

              {/* Animated corner accent */}
              <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                width: '100px',
                height: '100px',
                background: 'radial-gradient(circle at top left, rgba(167, 139, 250, 0.2) 0%, transparent 70%)',
                opacity: activeProject === project.id ? 1 : 0,
                transition: 'opacity 0.3s',
                pointerEvents: 'none'
              }}/>
              
              <div style={{
                position: 'absolute',
                bottom: '0',
                right: '0',
                width: '100px',
                height: '100px',
                background: 'radial-gradient(circle at bottom right, rgba(232, 121, 249, 0.2) 0%, transparent 70%)',
                opacity: activeProject === project.id ? 1 : 0,
                transition: 'opacity 0.3s',
                pointerEvents: 'none'
              }}/>
            </div>
          ))}
        </div>

        {/* View More/Show Less Buttons */}
        {projects.length > 3 && (
          <div style={{
            textAlign: 'center',
            marginTop: '60px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s',
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            {hasMoreProjects && (
              <button
                onClick={handleViewMore}
                style={{
                  padding: '16px 40px',
                  background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#0a0a0a',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 10px 30px rgba(167, 139, 250, 0.3)'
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
                View More Projects ({projects.length - visibleCount} remaining)
              </button>
            )}
            
            {visibleCount > 3 && (
              <button
                onClick={handleShowLess}
                style={{
                  padding: '16px 40px',
                  background: 'transparent',
                  border: '2px solid #a78bfa',
                  borderRadius: '12px',
                  color: '#a78bfa',
                  fontSize: '1rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(167, 139, 250, 0.1)';
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 10px 30px rgba(167, 139, 250, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Show Less
              </button>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(1); 
          }
          50% { 
            opacity: 0.5; 
            transform: scale(1.1); 
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;