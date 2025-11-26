// App.jsx - COMPLETE UPDATED FILE
import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

// Import data from portfolioData.js
import { 
  personalInfo as personalData, 
  projects as projectsData, 
  technicalSkills as skillsData 
} from './data/portfolioData';

// Import components
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

// --- ENHANCED COMPONENT DEFINITIONS ---

// 1. EnhancedThreeBackground
const EnhancedThreeBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Create particle systems
    const particleSystems = [];
    const colors = [0xa78bfa, 0xc084fc, 0xe879f9]; 
    
    colors.forEach((color, index) => {
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 3000;
      const posArray = new Float32Array(particlesCount * 3);

      for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 150;
      }

      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      
      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.08 + index * 0.02,
        color: color,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
      });

      const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
      particlesMesh.rotation.y = index * Math.PI / 3;
      scene.add(particlesMesh);
      particleSystems.push(particlesMesh);
    });

    // Add animated lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePoints = [];
    for(let i = 0; i < 100; i++) {
      linePoints.push(new THREE.Vector3(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100
      ));
    }
    lineGeometry.setFromPoints(linePoints);
    
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0xa78bfa, 
      transparent: true, 
      opacity: 0.3 
    });
    const line = new THREE.Line(lineGeometry, lineMaterial);
    scene.add(line);

    camera.position.z = 50;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };

    document.addEventListener('mousemove', onMouseMove);

    const clock = new THREE.Clock();
    
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;
      
      particleSystems.forEach((system, index) => {
        system.rotation.y = elapsedTime * (0.03 + index * 0.01);
        system.rotation.x = targetY * 0.3 + elapsedTime * 0.02;
        system.position.x = targetX * 10;
        system.position.y = -targetY * 10;
      });

      line.rotation.y = elapsedTime * 0.02;
      line.rotation.x = targetY * 0.2;
      
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onMouseMove);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      particleSystems.forEach(system => {
        system.geometry.dispose();
        system.material.dispose();
      });
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: -1 
      }} 
    />
  );
};

// 2. EnhancedNavbar
const EnhancedNavbar = ({ activeSection, scrollToSection }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{ 
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: scrolled ? 'rgba(10, 10, 10, 0.7)' : 'rgba(10, 10, 10, 0.5)', 
      backdropFilter: 'blur(30px)',
      borderBottom: `1px solid ${scrolled ? 'rgba(167, 139, 250, 0.5)' : 'rgba(167, 139, 250, 0.2)'}`,
      padding: '20px 0',
      zIndex: 1000,
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: scrolled ? '0 10px 40px rgba(167, 139, 250, 0.1)' : 'none'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div 
          onClick={() => scrollToSection('home')}
          style={{ 
            color: '#a78bfa', 
            fontSize: '1.8rem', 
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer'
          }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'rotate(45deg)',
            boxShadow: '0 5px 15px rgba(167, 139, 250, 0.3)'
          }}>
          </div>
          <span>Gaurang's Portfolio</span>
        </div>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          {['home', 'about', 'skills', 'projects', 'education', 'contact'].map(section => (
            <a 
              key={section}
              href={`#${section}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(section); }}
              style={{ 
                color: activeSection === section ? '#a78bfa' : '#ccd6f6',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: activeSection === section ? '700' : '500',
                transition: 'all 0.3s',
                position: 'relative',
                textTransform: 'capitalize',
                letterSpacing: '0.5px'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#a78bfa';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = activeSection === section ? '#a78bfa' : '#ccd6f6';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              {section}
              {activeSection === section && (
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, #a78bfa, #c084fc)',
                  borderRadius: '2px',
                  boxShadow: '0 2px 8px rgba(167, 139, 250, 0.5)'
                }}/>
              )}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

// 3. EnhancedHero - WITH DOWNLOAD CV BUTTON
const EnhancedHero = ({ personalInfo }) => {
  const PROFILE_IMAGE_URL = 'https://res.cloudinary.com/dmilgqv8u/image/upload/v1762461514/WhatsApp_Image_2025-03-18_at_13.28.26_cede9a8b_sqdbyf.jpg';

  // Download CV Handler
  const handleDownloadCV = () => {
    // ⚠️ IMPORTANT: Replace this URL with your actual CV file URL
    // You can upload your CV to:
    // 1. Google Drive (get shareable link)
    // 2. Dropbox
    // 3. Cloudinary
    // 4. GitHub repository
    
    const CV_URL = 'https://res.cloudinary.com/dmilgqv8u/image/upload/v1762491130/Final_cv._aj9tlb.jpg'; // 👈 REPLACE THIS WITH YOUR CV URL
    
    const link = document.createElement('a');
    link.href = CV_URL;
    link.download = 'Gaurang_Srivastav_CV.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      paddingTop: '100px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '80px', alignItems: 'center' }}>
          <div style={{ animation: 'fadeInLeft 1s ease-out' }}>
            <div style={{ 
              color: '#a78bfa', 
              fontSize: '1.2rem', 
              marginBottom: '20px',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Hello, I'm
            </div>
            <h1 style={{ 
              fontSize: '5rem', 
              fontWeight: '900', 
              color: '#fff',
              marginBottom: '20px',
              lineHeight: '1.1',
              background: 'linear-gradient(135deg, #fff 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {personalInfo.name}
            </h1>
            <h2 style={{ 
              fontSize: '2.5rem', 
              color: '#c084fc',
              marginBottom: '30px',
              fontWeight: '700'
            }}>
              {personalInfo.title}
            </h2>
            <p style={{ 
              fontSize: '1.2rem', 
              color: '#8892b0',
              lineHeight: '1.8',
              marginBottom: '40px',
              maxWidth: '600px'
            }}>
              {personalInfo.description}
            </p>
            
            {/* 🎯 UPDATED BUTTONS SECTION WITH DOWNLOAD CV */}
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {/* View My Work Button */}
              <a 
                href="#projects" 
                onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); }}
                style={{ 
                  padding: '18px 40px',
                  background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
                  color: '#0a0a0a',
                  textDecoration: 'none',
                  borderRadius: '12px',
                  fontWeight: '700',
                  fontSize: '1.1rem',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 10px 30px rgba(167, 139, 250, 0.3)',
                  border: 'none',
                  cursor: 'pointer'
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
                View My Work
              </a>

              {/* Contact Me Button */}
              <a 
                href="#contact" 
                onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}
                style={{ 
                  padding: '18px 40px',
                  background: 'transparent',
                  color: '#a78bfa',
                  textDecoration: 'none',
                  borderRadius: '12px',
                  fontWeight: '700',
                  fontSize: '1.1rem',
                  border: '2px solid #a78bfa',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer'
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
                Contact Me
              </a>

              {/* 🆕 DOWNLOAD CV BUTTON - NEW! */}
              <button
                onClick={handleDownloadCV}
                style={{ 
                  padding: '18px 40px',
                  background: 'linear-gradient(135deg, #e879f9, #a78bfa)',
                  color: '#0a0a0a',
                  textDecoration: 'none',
                  borderRadius: '12px',
                  fontWeight: '700',
                  fontSize: '1.1rem',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 10px 30px rgba(232, 121, 249, 0.3)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(232, 121, 249, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(232, 121, 249, 0.3)';
                }}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  fill="currentColor" 
                  viewBox="0 0 16 16"
                >
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
                </svg>
                Download CV
              </button>
            </div>

            {/* Social Links */}
            <div style={{ marginTop: '50px', display: 'flex', gap: '25px' }}>
              {[
                { href: personalInfo.github, d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" },
                { href: personalInfo.linkedin, d: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ 
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    border: '2px solid rgba(167, 139, 250, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s',
                    background: 'rgba(167, 139, 250, 0.05)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.fill = '#0a0a0a';
                    e.currentTarget.style.background = '#a78bfa';
                    e.currentTarget.style.transform = 'translateY(-5px) rotate(5deg)';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(167, 139, 250, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.fill = '#a78bfa';
                    e.currentTarget.style.background = 'rgba(167, 139, 250, 0.05)';
                    e.currentTarget.style.transform = 'translateY(0) rotate(0deg)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#a78bfa" viewBox="0 0 16 16" style={{ transition: 'fill 0.3s' }}>
                    <path d={social.d}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '400px',
              height: '400px',
              margin: '0 auto',
              position: 'relative',
              animation: 'float 6s ease-in-out infinite'
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                background: 'linear-gradient(135deg, #a78bfa 0%, #c084fc 50%, #e879f9 100%)',
                animation: 'morph 8s ease-in-out infinite',
                filter: 'blur(40px)',
                opacity: 0.6
              }}/>
              <div style={{
                position: 'absolute',
                inset: '30px', 
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                background: `url(${PROFILE_IMAGE_URL}) no-repeat center center`,
                backgroundSize: 'cover',
                backgroundPosition: 'top center', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '120px',
                fontWeight: '900',
                color: '#a78bfa',
                animation: 'morph 8s ease-in-out infinite reverse',
                boxShadow: 'inset 0 0 50px rgba(167, 139, 250, 0.2)'
              }}>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes morph {
          0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          25% { border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%; }
          50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
          75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
        }
      `}</style>
    </section>
  );
};

// --- MAIN APP COMPONENT ---

const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (section) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(section);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200; 

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      
      <div style={{ 
        background: 'transparent',
        minHeight: '100vh',
        color: '#fff',
        fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        position: 'relative'
      }}>
        
        <EnhancedThreeBackground />
        <EnhancedNavbar activeSection={activeSection} scrollToSection={scrollToSection} />
        
        <main style={{ paddingTop: '100px' }}>
          <EnhancedHero personalInfo={personalData} /> 
          <About personalInfo={personalData} />
          <Skills technicalSkills={skillsData} />
          <Projects projects={projectsData} />
          <Education />
          <Contact personalInfo={personalData} />
        </main>
      </div>
    </>
  );
};

export default App;