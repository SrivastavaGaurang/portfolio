// src/data/portfolioData.js

export const personalInfo = {
  name: "Gaurang Srivastava",
  title: "Full-Stack Developer",
  subtitle: "MCA Student | AI-Driven Health Applications | IoT Innovator",
  description: "I am a passionate and dedicated full-stack developer, currently pursuing my Master of Computer Applications (MCA) at Lovely Professional University. I have strong fundamentals in programming and specialize in both front-end and back-end development, with a keen interest in AI-driven health applications and IoT-based innovative solutions.",
  location: "Gorakhpur, Uttar Pradesh, India",
  email: "gaurangsrivastava312@gmail.com",
  phone: "+91-638969XXXX",
  github: "https://github.com/SrivastavaGaurang",
  linkedin: "https://www.linkedin.com/feed/",
  twitter: "https://twitter.com/yourusername"
};

export const projects = [
  {
    id: 1,
    title: "MedLytics",
    subtitle: "AI-Driven Health Analytics Platform",
    description: "An innovative health analytics platform that uses machine learning to analyze health patterns and predict early signs of mental health conditions. Built with advanced AI/ML algorithms for accurate health monitoring.",
    technologies: ["Python", "TensorFlow", "React", "Node.js", "MongoDB", "Machine Learning"],
    date: "2024",
    github: "https://github.com/yourusername/medlytics",
    live: "https://medlytics-demo.com",
    featured: true
  },
  {
    id: 2,
    title: "HackQuest",
    subtitle: "Cybersecurity Learning Platform",
    description: "A gamified cybersecurity learning platform featuring interactive modules for practical security training. Includes Capture The Flag challenges and hands-on security exercises.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Docker", "Security Tools"],
    date: "2023",
    github: "https://github.com/yourusername/hackquest",
    live: "https://hackquest-demo.com",
    featured: true
  },
  {
    id: 3,
    title: "AIIMS Hospital Mobile App",
    subtitle: "Hospital Service Navigation",
    description: "Improved hospital service navigation and appointment booking system using Angular and Ionic. Enhanced patient experience with intuitive UI/UX and real-time updates.",
    technologies: ["Angular", "Ionic", "TypeScript", "Firebase", "REST API"],
    date: "2023",
    github: "https://github.com/yourusername/aiims-app",
    live: "https://aiims-app-demo.com",
    featured: true
  },
  {
    id: 4,
    title: "Smart Door Temple",
    subtitle: "IoT-Based Energy Conversion System",
    description: "Developed an innovative Smart Door Temple using Raspberry Pi that converts mechanical energy into electricity. Features IoT-based automation for smart energy management and remote monitoring.",
    technologies: ["Raspberry Pi", "Python", "IoT", "Sensors", "Energy Conversion", "Automation"],
    date: "2024",
    github: "https://github.com/yourusername/smart-door-temple",
    live: null,
    featured: true
  },

  {
    id: 6,
    title: "SecureVault",
    subtitle: "Encrypted Password Manager",
    description: "A robust password management system with military-grade encryption, biometric authentication, and cross-platform synchronization. Features secure password generation and breach monitoring capabilities.",
    technologies: ["TypeScript", "Electron", "AES-256", "PostgreSQL", "REST API", "Cryptography"],
    date: "2023",
    github: "https://github.com/yourusername/securevault",
    live: null,
    featured: false
  },
  {
    id: 7,
    title: "SmartHome Hub",
    subtitle: "Unified IoT Control System",
    description: "Centralized smart home automation system integrating multiple IoT devices with voice control, scheduling, and energy optimization features. Built with Raspberry Pi and supports 20+ device types.",
    technologies: ["Raspberry Pi", "Python", "MQTT", "React Native", "IoT", "Voice Recognition"],
    date: "2024",
    github: "https://github.com/yourusername/smarthome-hub",
    live: null,
    featured: false
  }
];


export const technicalSkills = {
  programming: ["Python", "JavaScript", "TypeScript", "C++", "SQL","MongoDB"],
  frontend: ["React", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Ionic","Three.js"],
  backend: ["Node.js", "Express", "Django", "REST API"],
  tools: ["Git", "Docker", "VS Code", "Postman", "MongoDB", "PostgreSQL" ,"cursor"],
  aiml: ["TensorFlow",  "Pandas", "NumPy", "Machine Learning", "Deep Learning"],
  devops: ["Linux", "Raspberry Pi", "IoT", "CI/CD", "Cloud Services"]
};

export const education = [
  {
    degree: "Master of Computer Applications",
    institution: "Lovely Professional University",
    location: "Phagwara, India",
    duration: "Present",
    cgpa: "In Progress",
    description: "Building on a strong foundation from BCA, developing expertise in advanced full-stack development, AI/ML, and cybersecurity."
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "Lovely Professional University",
    location: "Phagwara, India",
    duration: "2020-2023",
    cgpa: "6.5",
    description: "Comprehensive study of computer applications with focus on programming fundamentals and software development."
  },
  {
    degree: "Higher Secondary",
    institution: "Navals Academy",
    location: "Gorakhpur",
    cgpa: "6",
    description: "Completed higher secondary education with focus on science and mathematics."
  },
  {
    degree: "Secondary",
    institution: "Navals Academy",
    location: "Gorakhpur",
    cgpa: "7",
    description: "Foundational education with strong academic performance."
  }
];

export const certifications = [
  {
    title: "Introduction to Front-End Development",
    issuer: "Coursera",
    date: "July 30, 2023",
    description: "Comprehensive course covering modern front-end development practices."
  },
  {
    title: "Interfacing with the Arduino",
    issuer: "Coursera",
    date: "November 29, 2023",
    description: "Learned IoT and hardware interfacing with Arduino platforms."
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google",
    date: "January 26, 2024",
    description: "Understanding of generative AI technologies and applications."
  }
];

export const achievements = [
  {
    title: "Capture The Flag Competition",
    date: "January 2023",
    description: "Participated in cybersecurity competition, enhancing practical security and problem-solving skills.",
    icon: "🛡️"
  },
  {
    title: "One World Event Participation",
    date: "April 2023",
    description: "Engaged in cultural exchange and global awareness initiatives, fostering cross-cultural understanding.",
    icon: "🌍"
  },
  {
    title: "Google Developer Student Club Member",
    date: "April 2024",
    description: "Active member of Google Developer Student Club at Punjab chapter, collaborating on innovative tech projects.",
    icon: "👥"
  }
];

export const stats = [
  { label: "Projects Completed", value: "15+", icon: "🚀" },
  { label: "Technologies Mastered", value: "1+", icon: "💻" },
  { label: "Years of Experience", value: "1+", icon: "⭐" },
  { label: "Certifications", value: "3+", icon: "🏆" }
];

export const interests = [
  "AI & Machine Learning",
  "IoT & Smart Systems",
  "Cybersecurity",
  "Health Tech Innovation",
  "Full-Stack Development",
  "Open Source Contribution"
];