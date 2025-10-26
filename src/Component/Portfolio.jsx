import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import about from '../assets/about.jpg'
import workone from '../assets/workone.jpg'
import worktwo from '../assets/worktwo.jpg'
import workthree from '../assets/workthree.jpg'


import UIUXDesign from '../assets/UIUXDesign.jpeg'
import WebDesign from '../assets/WebDesign.jpeg'
import WebDevelopment from '../assets/WebDevelopment.jpeg'



// 3D Animated Background Component
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} />
        <FloatingSphere position={[-2, 0, 0]} color="#3B82F6" />
        <FloatingSphere position={[2, 1, 0]} color="#8B5CF6" />
        <FloatingSphere position={[0, -1, 0]} color="#06B6D4" />
      </Canvas>
    </div>
  );
};

const FloatingSphere = ({ position, color }) => {
  const meshRef = React.useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime) * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} position={position} args={[1, 100, 200]} scale={1.5}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.3}
        speed={1.5}
        roughness={0.2}
        metalness={0.1}
      />
    </Sphere>
  );
};

// 3D Card Component
const ThreeDCard = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ 
        scale: 1.05,
        rotateY: 5,
        rotateX: 5
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6 transform-gpu hover:shadow-2xl transition-shadow duration-300">
        {children}
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('skills');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitMessage, setSubmitMessage] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const openTab = (tabName) => {
    setActiveTab(tabName);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const scriptURL = 'https://script.google.com/macros/s/AKfycbzii5X4IZFzWc4ThMSy-yOMy2-lPi1OVQm82H-nVCBjWSY0AeoXt5etaRf3jjaxxGq1sQ/exec';
    try {
      const response = await fetch(scriptURL, {
        method: 'POST',
        body: new FormData(e.target),
      });
      if (response.ok) {
        setSubmitMessage('Message sent successfully! 🎉');
        setTimeout(() => setSubmitMessage(''), 5000);
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Error!', error.message);
      setSubmitMessage('Failed to send message. Please try again.');
      setTimeout(() => setSubmitMessage(''), 5000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="bg-white text-gray-800 min-h-screen font-sans overflow-x-hidden">
      <AnimatedBackground />
      
      {/* Animated Cursor Effect */}
      <div 
        className="fixed w-4 h-4 bg-blue-500 rounded-full mix-blend-multiply pointer-events-none z-50 transition-transform duration-100"
        style={{
          left: `${(mousePosition.x + 1) * 50}%`,
          top: `${(mousePosition.y + 1) * 50}%`,
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* Header/Navigation */}
      <motion.header 
        id="header" 
        className="relative py-20 overflow-hidden bg-gradient-to-r from-blue-500 to-purple-600 text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="container mx-auto px-4 relative z-10">
          <nav className="flex justify-between items-center mb-8">
            <motion.div 
              className="logo text-2xl font-bold"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              THA<span className="text-yellow-300">HA</span>
            </motion.div>
            
            <ul
              id="sidemenu"
              className={`${
                isMenuOpen ? 'flex' : 'hidden'
              } md:flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 absolute md:static top-16 left-0 w-full md:w-auto bg-white md:bg-transparent text-gray-800 md:text-white p-4 md:p-0 rounded-lg md:rounded-none shadow-lg md:shadow-none z-50`}
            >
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <motion.li key={item} whileHover={{ scale: 1.1 }}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="hover:text-yellow-300 transition-colors duration-300 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="md:hidden z-50">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleMenu}
                className="text-white p-2"
              >
                {isMenuOpen ? '✕' : '☰'}
              </motion.button>
            </div>
          </nav>

          <motion.div 
            className="header-text text-center md:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <motion.p 
              className="text-lg mb-4 text-blue-100 font-semibold"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              SOFTWARE DEVELOPER
            </motion.p>
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              Hi, I'm <span className="text-yellow-300 block md:inline">MUHAMMED THAHA</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
            >
              Crafting Digital Experiences with Code & Creativity
            </motion.p>
          </motion.div>
        </div>
      </motion.header>

      {/* About Section */}
      <motion.section 
        id="about" 
        className="py-20 relative bg-gray-50"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div className="flex flex-col md:flex-row items-center gap-12" variants={itemVariants}>
            <div className="about-col-1 flex-shrink-0">
              <ThreeDCard className="w-80 h-80">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center overflow-hidden">
                  <img 
                    src={about} 
                    alt="Muhammed Thaha - Software Developer"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </ThreeDCard>
            </div>
            
            <div className="about-col-2 flex-1">
              <motion.h1 className="sub-title text-4xl font-bold mb-6 text-gray-800" variants={itemVariants}>
                About Me
              </motion.h1>
              
              <motion.p className="text-lg mb-8 leading-relaxed text-gray-600" variants={itemVariants}>
                A passionate Full-Stack Developer specializing in modern web technologies, 
                focused on building scalable, high-performance web applications with clean, 
                user-centered design. Dedicated to delivering impactful digital solutions.
              </motion.p>

              <motion.div className="tab-titles flex space-x-4 mb-6" variants={itemVariants}>
                {['skills', 'experience', 'education'].map((tab) => (
                  <motion.button
                    key={tab}
                    className={`cursor-pointer py-3 px-6 rounded-xl transition-all duration-300 font-semibold ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }`}
                    onClick={() => openTab(tab)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </motion.button>
                ))}
              </motion.div>

              <motion.div className="tab-contents" variants={itemVariants}>
                <AnimatePresence mode="wait">
                  {activeTab === 'skills' && (
                    <motion.ul 
                      className="space-y-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ThreeDCard>
                        <li>
                          <span className="font-bold text-blue-600 text-lg">UI/UX Design</span>
                          <br />
                          <span className="text-gray-600">Creating intuitive and beautiful user interfaces</span>
                        </li>
                      </ThreeDCard>
                      <ThreeDCard>
                        <li>
                          <span className="font-bold text-green-600 text-lg">Full-Stack Development</span>
                          <br />
                          <span className="text-gray-600">Python, JavaScript, React, Node.js, SQL, HTML, CSS</span>
                        </li>
                      </ThreeDCard>
                    </motion.ul>
                  )}

                  {activeTab === 'experience' && (
                    <motion.ul 
                      className="space-y-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ThreeDCard>
                        <li>
                          <span className="font-bold text-green-600 text-lg">2025 - Present</span>
                          <br />
                          Intern Software Developer at Techolas Technologies
                        </li>
                      </ThreeDCard>
                      <ThreeDCard>
                        <li>
                          <span className="font-bold text-green-600 text-lg">2025 Jan - 2025 April</span>
                          <br />
                          Freelance Frontend Design (Client Projects)
                          <br />
                          <span className="text-gray-600">Delivered stunning and responsive website frontend designs for diverse clients</span>
                        </li>
                      </ThreeDCard>
                    </motion.ul>
                  )}

                  {activeTab === 'education' && (
                    <motion.ul 
                      className="space-y-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ThreeDCard>
                        <li>
                          <span className="font-bold text-purple-600 text-lg">2024 - Currently</span>
                          <br />
                          Bachelor of Commerce, IGNOU OPEN UNIVERSITY
                          <br />
                          <span className="text-gray-600">(2nd Year) Ongoing</span>
                        </li>
                      </ThreeDCard>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section 
        id="services" 
        className="py-20 relative bg-white"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.h1 
            className="sub-title text-4xl font-bold text-center mb-16 text-gray-800"
            variants={itemVariants}
          >
            My Services
          </motion.h1>
          
          <div className="services-list grid md:grid-cols-3 gap-8">
            {[
              {
                icon:WebDesign,
                title: "Web Design",
                description: "Creating beautiful, responsive websites that provide exceptional user experiences across all devices.",
                color: "from-blue-50 to-blue-100",
                textColor: "text-blue-600"
              },
              {
                icon: UIUXDesign,
                title: "UI/UX Design",
                description: "Designing intuitive user interfaces and experiences that engage users and drive conversions.",
                color: "from-green-50 to-green-100",
                textColor: "text-green-600"
              },
              {
                icon: WebDevelopment,
                title: "Web Development",
                description: "Building fast, responsive, and SEO-friendly websites using modern technologies like React, Node.js, and more.",
                color: "from-purple-50 to-purple-100",
                textColor: "text-purple-600"
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -10
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ThreeDCard className={`h-full bg-gradient-to-br ${service.color} border border-gray-200`}>
                  <div className="text-center">
                    <div className="w-full h-40 mb-4 rounded-xl overflow-hidden">
                      <img 
                        src={service.icon} 
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h2 className={`text-2xl font-bold mb-4 ${service.textColor}`}>
                      {service.title}
                    </h2>
                    <p className="mb-6 text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    <motion.a 
                      href="#" 
                      className={`inline-block ${service.textColor} hover:underline font-semibold`}
                      whileHover={{ x: 5 }}
                    >
                      Learn more →
                    </motion.a>
                  </div>
                </ThreeDCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Portfolio Section */}
      <motion.section 
        id="portfolio" 
        className="py-20 relative bg-gray-50"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.h1 
            className="sub-title text-4xl font-bold text-center mb-16 text-gray-800"
            variants={itemVariants}
          >
            My Work
          </motion.h1>
          
          <div className="work-list grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                image: workone,
                title: "E-commerce Platform",
                description: "A modern e-commerce platform with product browsing, detailed views, and seamless purchasing experience.",
                gradient: "from-blue-100 to-cyan-100"
              },
              {
                image: worktwo,
                title: "College Management System",
                description: "Complete frontend for a school management system with intuitive navigation and responsive design.",
                gradient: "from-green-100 to-emerald-100"
              },
              {
                image: workthree,
                title: "Restaurant Website", 
                description: "Beautiful restaurant website showcasing menus, reservations, and culinary experiences.",
                gradient: "from-purple-100 to-pink-100"
              }
            ].map((work, index) => (
              <motion.div
                key={work.title}
                className="work relative overflow-hidden rounded-2xl group"
                variants={itemVariants}
                whileHover="hover"
                initial="rest"
              >
                <ThreeDCard className="h-80">
                  <div className={`w-full h-64 rounded-xl overflow-hidden`}>
                    <img 
                      src={work.image} 
                      alt={work.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <motion.div 
                    className="layer absolute inset-0 bg-black/80 flex flex-col justify-center items-center text-white p-6 rounded-xl"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold mb-2 text-yellow-300">{work.title}</h3>
                    <p className="text-sm mb-4 text-center text-gray-200">{work.description}</p>
                    <motion.a 
                      href="#" 
                      className="text-yellow-300 text-2xl"
                      whileHover={{ scale: 1.2 }}
                    >
                      ↗
                    </motion.a>
                  </motion.div>
                </ThreeDCard>
              </motion.div>
            ))}
          </div>
          
          <motion.div className="text-center" variants={itemVariants}>
            <motion.a 
              href="#" 
              className="btn inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-8 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              View More Projects
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        id="contact" 
        className="py-20 relative bg-white"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div className="flex flex-col lg:flex-row gap-12" variants={itemVariants}>
            {/* Contact Left */}
            <div className="contact-left flex-1">
              <ThreeDCard className="h-full p-8">
                <h1 className="sub-title text-3xl font-bold mb-8 text-gray-800">Get In Touch</h1>
                
                <motion.div 
                  className="space-y-6 mb-8"
                  variants={containerVariants}
                >
                  <motion.p className="text-xl flex items-center text-gray-700" variants={itemVariants}>
                    <span className="text-blue-500 mr-4 text-2xl">✉️</span>
                    <a href="mailto:thahakt88@gmail.com" className="hover:text-blue-500 transition-colors">
                      thahakt88@gmail.com
                    </a>
                  </motion.p>
                  
                  <motion.p className="text-xl flex items-center text-gray-700" variants={itemVariants}>
                    <span className="text-green-500 mr-4 text-2xl">📱</span>
                    <a href="tel:8714285909" className="hover:text-green-500 transition-colors">
                      +91 8714285909
                    </a>
                  </motion.p>
                </motion.div>

                <motion.div 
                  className="social-icons flex space-x-6 mb-8"
                  variants={itemVariants}
                >
                  {[
                    { icon: "💼", href: "https://linkedin.com", color: "text-blue-500" },
                    { icon: "🐙", href: "https://github.com/thahakt", color: "text-gray-600" },
                    { icon: "📷", href: "https://instagram.com", color: "text-pink-500" }
                  ].map((social, index) => (
                    <motion.a
                      key={social.href}
                      href={social.href}
                      className={`text-3xl ${social.color} hover:scale-110 transition-transform`}
                      whileHover={{ scale: 1.2, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </motion.div>

                <motion.a 
                  href="#" 
                  download 
                  className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-8 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  📄 Download CV
                </motion.a>
              </ThreeDCard>
            </div>

            {/* Contact Right */}
            <div className="contact-right flex-1">
              <ThreeDCard className="p-8">
                <form name="submit-to-google-sheet" onSubmit={handleSubmit} className="space-y-6">
                  <motion.div variants={itemVariants}>
                    <input
                      type="text"
                      name="Name"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500"
                    />
                  </motion.div>
                  
                  <motion.div variants={itemVariants}>
                    <input
                      type="email"
                      name="Email"
                      placeholder="Your Email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500"
                    />
                  </motion.div>
                  
                  <motion.div variants={itemVariants}>
                    <textarea
                      name="Message"
                      rows="6"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500 resize-none"
                    ></textarea>
                  </motion.div>
                  
                  <motion.button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message 🚀
                  </motion.button>
                </form>
                
                {submitMessage && (
                  <motion.p 
                    className="mt-4 text-green-600 text-center font-semibold"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {submitMessage}
                  </motion.p>
                )}
              </ThreeDCard>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div 
            className="copyright text-center mt-16 pt-8 border-t border-gray-200"
            variants={itemVariants}
          >
            <p className="text-gray-600">
              © {new Date().getFullYear()} Muhammed Thaha. All rights reserved.
            </p>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Portfolio;