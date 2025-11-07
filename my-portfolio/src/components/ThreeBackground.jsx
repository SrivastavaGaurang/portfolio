// src/components/ThreeBackground.jsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.015);
    
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Create multiple particle systems with gradient colors
    const particleSystems = [];
    const colors = [
      { color: 0xa78bfa, size: 0.08 },
      { color: 0xc084fc, size: 0.12 },
      { color: 0xe879f9, size: 0.06 }
    ];
    
    colors.forEach((config, index) => {
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 4000;
      const posArray = new Float32Array(particlesCount * 3);
      const scaleArray = new Float32Array(particlesCount);

      for(let i = 0; i < particlesCount * 3; i += 3) {
        // Create a sphere distribution
        const radius = 50 + Math.random() * 50;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
        posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
        posArray[i + 2] = radius * Math.cos(phi);
        scaleArray[i / 3] = Math.random();
      }

      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      particlesGeometry.setAttribute('scale', new THREE.BufferAttribute(scaleArray, 1));
      
      const particlesMaterial = new THREE.PointsMaterial({
        size: config.size,
        color: config.color,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
      });

      const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
      particlesMesh.rotation.y = index * (Math.PI * 2 / 3);
      scene.add(particlesMesh);
      particleSystems.push({
        mesh: particlesMesh,
        rotationSpeed: 0.0002 + index * 0.0001,
        posArray: posArray
      });
    });

    // Create interconnecting lines
    const connections = [];
    for (let i = 0; i < 50; i++) {
      const lineGeometry = new THREE.BufferGeometry();
      const points = [];
      const numPoints = 20;
      
      for(let j = 0; j < numPoints; j++) {
        const angle = (j / numPoints) * Math.PI * 4;
        const radius = 30 + Math.sin(angle) * 10;
        points.push(new THREE.Vector3(
          Math.cos(angle) * radius + (Math.random() - 0.5) * 20,
          Math.sin(angle * 2) * 15 + (Math.random() - 0.5) * 20,
          Math.sin(angle) * radius + (Math.random() - 0.5) * 20
        ));
      }
      
      lineGeometry.setFromPoints(points);
      
      const lineMaterial = new THREE.LineBasicMaterial({ 
        color: i % 3 === 0 ? 0xa78bfa : (i % 3 === 1 ? 0xc084fc : 0xe879f9),
        transparent: true, 
        opacity: 0.15,
        blending: THREE.AdditiveBlending
      });
      
      const line = new THREE.Line(lineGeometry, lineMaterial);
      line.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      scene.add(line);
      connections.push({
        line,
        rotationSpeed: 0.0001 + Math.random() * 0.0002
      });
    }

    // Add ambient glow spheres
    const glowSpheres = [];
    for (let i = 0; i < 8; i++) {
      const sphereGeometry = new THREE.SphereGeometry(2, 16, 16);
      const sphereMaterial = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xa78bfa : 0xe879f9,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
      });
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
      
      const angle = (i / 8) * Math.PI * 2;
      sphere.position.set(
        Math.cos(angle) * 40,
        Math.sin(angle * 2) * 20,
        Math.sin(angle) * 40
      );
      
      scene.add(sphere);
      glowSpheres.push({
        sphere,
        initialPos: sphere.position.clone(),
        offset: i * 0.5
      });
    }

    camera.position.z = 60;
    camera.position.y = 10;

    // Mouse interaction with smooth following
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };

    document.addEventListener('mousemove', onMouseMove);

    // Animation loop
    const clock = new THREE.Clock();
    let animationId;
    
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      const elapsedTime = clock.getElapsedTime();
      
      // Smooth mouse following
      targetX += (mouseX - targetX) * 0.03;
      targetY += (mouseY - targetY) * 0.03;
      
      // Animate particle systems
      particleSystems.forEach((system, index) => {
        system.mesh.rotation.y += system.rotationSpeed;
        system.mesh.rotation.x = Math.sin(elapsedTime * 0.3 + index) * 0.1 + targetY * 0.3;
        system.mesh.position.x = Math.sin(elapsedTime * 0.2 + index) * 5 + targetX * 15;
        system.mesh.position.y = Math.cos(elapsedTime * 0.15 + index) * 5 - targetY * 15;
        
        // Animate individual particles
        const positions = system.mesh.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
          const originalY = system.posArray[i + 1];
          positions[i + 1] = originalY + Math.sin(elapsedTime + positions[i] * 0.01) * 2;
        }
        system.mesh.geometry.attributes.position.needsUpdate = true;
      });

      // Animate connection lines
      connections.forEach(conn => {
        conn.line.rotation.x += conn.rotationSpeed;
        conn.line.rotation.y += conn.rotationSpeed * 1.5;
        conn.line.material.opacity = 0.1 + Math.sin(elapsedTime + conn.line.rotation.x) * 0.05;
      });

      // Animate glow spheres
      glowSpheres.forEach(item => {
        const { sphere, initialPos, offset } = item;
        sphere.position.x = initialPos.x + Math.sin(elapsedTime * 0.5 + offset) * 10;
        sphere.position.y = initialPos.y + Math.cos(elapsedTime * 0.3 + offset) * 10;
        sphere.position.z = initialPos.z + Math.sin(elapsedTime * 0.4 + offset) * 10;
        sphere.material.opacity = 0.2 + Math.sin(elapsedTime * 2 + offset) * 0.1;
        sphere.scale.setScalar(1 + Math.sin(elapsedTime * 3 + offset) * 0.3);
      });

      // Camera subtle movement
      camera.position.x = targetX * 10;
      camera.position.y = 10 - targetY * 10;
      camera.lookAt(scene.position);
      
      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationId);
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      particleSystems.forEach(system => {
        system.mesh.geometry.dispose();
        system.mesh.material.dispose();
      });
      
      connections.forEach(conn => {
        conn.line.geometry.dispose();
        conn.line.material.dispose();
      });
      
      glowSpheres.forEach(item => {
        item.sphere.geometry.dispose();
        item.sphere.material.dispose();
      });
      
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
        zIndex: -1,
        pointerEvents: 'none'
      }} 
    />
  );
};

export default ThreeBackground;