
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import LogoKantorHitam from '../../assets/Logo-Kantor.png'
import LogoKantorPutih from '../../assets/Logo-Kantor-White.png'
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServiceHovered, setIsServiceHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const serviceItems = [
    { name: 'Recording', path: '/service/record' },
    { name: 'Mixing', path: '/service/mix' },
    { name: 'Producing', path: '/service/produce' },
    { name: 'Distributing', path: '/service/distribute' },
  ];

  const dropdownVariants = {
    hidden: { 
      opacity: 0, 
      y: -10, 
      transition: { duration: 0.2 } 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: -10 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3 }
    },
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className={`navbar fixed-top ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
        <div className="container-fluid" style={{ maxWidth: '1080px' }}>
          <div className="d-flex justify-content-between align-items-center w-100">
            
            {/* Left Section - Desktop Links */}
            <div className="navbar-links-left d-none d-lg-flex">
              <NavLink 
                to="/" 
                className="nav-link"
                style={({ isActive }: { isActive: boolean }) => 
                  isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                }
              >
                Home
              </NavLink>
              
              <NavLink 
                to="/project" 
                className="nav-link"
                style={({ isActive }: { isActive: boolean }) => 
                  isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                }
              >
                Project
              </NavLink>
              
              <div 
                className="nav-link dropdown-container"
                onMouseEnter={() => setIsServiceHovered(true)}
                onMouseLeave={() => setIsServiceHovered(false)}
              >
                <span className="nav-link-text">Service</span>
                <AnimatePresence>
                  {isServiceHovered && (
                    <motion.div
                      className="dropdown-menu-custom"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={dropdownVariants}
                    >
                      {serviceItems.map((item) => (
                        <motion.div key={item.name} variants={itemVariants}>
                          <NavLink
                            to={item.path}
                            className="dropdown-item-custom"
                            style={({ isActive }: { isActive: boolean }) => 
                              isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                            }
                          >
                            {item.name}
                          </NavLink>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Center Section - Logo */}
            <div className="navbar-logo d-none d-lg-block">
              <img 
                src={isScrolled ? LogoKantorHitam : LogoKantorPutih}
                alt="Kantor Records" 
                className="logo-img"
                style={{ height: '70px', width: 'auto' }}
              />
            </div>

            {/* Right Section - Desktop Links */}
            <div className="navbar-links-right d-none d-lg-flex">
              <NavLink 
                to="/about" 
                className="nav-link"
                style={({ isActive }: { isActive: boolean }) => 
                  isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                }
              >
                About
              </NavLink>
              
              <NavLink 
                to="/contact" 
                className="nav-link"
                style={({ isActive }: { isActive: boolean }) => 
                  isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                }
              >
                Contact
              </NavLink>
              
              <NavLink 
                to="https://www.instagram.com/kantorrecords" 
                className="nav-link btn btn-warning cta-button"
              >
                Follow Us!
              </NavLink>
            </div>

            {/* Mobile Hamburger Menu */}
            <div className="d-lg-none">
              <button
                className="hamburger-btn"
                onClick={toggleMobileMenu}
                aria-label="Toggle navigation menu"
              >
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Off-Canvas Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="mobile-menu-header">
                <button
                  className="mobile-close-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  ×
                </button>
              </div>
              
              <div className="mobile-menu-content">
                <NavLink 
                  to="/" 
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={({ isActive }: { isActive: boolean }) => 
                    isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                  }
                >
                  Home
                </NavLink>
                
                <NavLink 
                  to="/project" 
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={({ isActive }: { isActive: boolean }) => 
                    isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                  }
                >
                  Project
                </NavLink>
                
                <div className="mobile-service-section">
                  <span className="mobile-service-title">Service</span>
                  {serviceItems.map((item) => (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      className="mobile-nav-link mobile-service-item"
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={({ isActive }: { isActive: boolean }) => 
                        isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                      }
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
                
                <NavLink 
                  to="/about" 
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={({ isActive }: { isActive: boolean }) => 
                    isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                  }
                >
                  About
                </NavLink>
                
                <NavLink 
                  to="/contact" 
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={({ isActive }: { isActive: boolean }) => 
                    isActive ? { backgroundColor: '#FF8C00', color: 'white' } : {}
                  }
                >
                  Contact
                </NavLink>
                
                {/* <NavLink 
                  to="/visit" 
                  className="mobile-nav-link mobile-cta-button"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Visit Us!
                </NavLink> */}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;