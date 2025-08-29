import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { FaBolt, FaCogs, FaGlobe, FaHandsHelping, FaMoon, FaRegAddressCard } from 'react-icons/fa';
import { IoMdArrowDropdown, IoMdContact, IoMdHome, IoMdInformationCircle } from 'react-icons/io';
import NavbarWithSearch from './searchNavigation';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);
  const { t, i18n } = useTranslation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isScrolledUp, setIsScrolledUp] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const currentLanguage = i18n.language;
  const [daysToRamadan, setDaysToRamadan] = useState(0);
  const [daysToEid, setDaysToEid] = useState(0);
  const [ramadanProgress, setRamadanProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const ramadanStart = new Date('2025-03-01');
    const ramadanEnd = new Date('2025-03-30');
    const eidDate = new Date('2025-04-01');
    const today = new Date();

    const timeToRamadan = ramadanStart - today;
    const daysToRamadan = Math.ceil(timeToRamadan / (1000 * 60 * 60 * 24));
    setDaysToRamadan(daysToRamadan);

    const timeToEid = eidDate - today;
    const daysToEid = Math.ceil(timeToEid / (1000 * 60 * 60 * 24));
    setDaysToEid(daysToEid);

    if (today >= ramadanStart && today <= ramadanEnd) {
      const totalDays = (ramadanEnd - ramadanStart) / (1000 * 60 * 60 * 24);
      const daysPassed = (today - ramadanStart) / (1000 * 60 * 60 * 24);
      const progress = (daysPassed / totalDays) * 100;
      setRamadanProgress(progress);
    } else {
      setRamadanProgress(0);
    }
  }, []);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolledUp(currentScrollTop <= lastScrollTop);
      setLastScrollTop(currentScrollTop <= 0 ? 0 : currentScrollTop);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollTop]);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
    document.body.classList.toggle('overflow-hidden', !isSidebarOpen);
  };

  const [showModal, setShowModal] = useState(false);

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    document.body.classList.remove('overflow-hidden');
    if (path.startsWith('#')) {
      const sectionId = path.substring(1);
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          const fallbackTarget = document.getElementById(sectionId);
          if (fallbackTarget) fallbackTarget.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      navigate(path);
    }
  };

  useEffect(() => {
    return () => document.body.classList.remove('overflow-hidden');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full bg-gradient-to-r from-green-700 via-teal-600 to-blue-600 shadow-2xl transition-all duration-300 z-50 ${!isScrolledUp ? '-translate-y-full' : ''}`}>
        <div className="container mx-auto flex justify-between items-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl font-extrabold tracking-wide flex items-center"
          >
            <span className="text-white drop-shadow-md">Bedoui</span>
            <span className="text-yellow-400 drop-shadow-md">Elec</span>
          </motion.div>

          <div className="flex-grow mx-2 sm:mx-4 max-w-xl sm:max-w-2xl">
            <NavbarWithSearch
              isMobile={isMobile}
              onOpenModal={() => setShowModal(true)}
              onCloseModal={() => setShowModal(false)}
              showModal={showModal}
            />
          </div>

          <div className="flex items-center space-x-4 sm:space-x-6">
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white text-sm sm:text-lg font-semibold hidden sm:flex items-center gap-2"
            >
              {daysToRamadan > 0 ? (
                `${daysToRamadan} days to Ramadan 🌙`
              ) : daysToEid > 0 ? (
                `${daysToEid} days to Eid! 🎉`
              ) : (
                'Eid Mubarak! 🌙'
              )}
            </motion.div>
            {ramadanProgress > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16"
              >
                <svg className="w-full h-full" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="none"
                    stroke="url(#ramadan-grad)"
                    strokeWidth="2"
                    strokeDasharray={`${ramadanProgress}, 100`}
                    strokeLinecap="round"
                    transform="rotate(-90 18 18)"
                  />
                  <defs>
                    <linearGradient id="ramadan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: "#facc15", stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: "#f97316", stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xs sm:text-sm font-semibold text-yellow-400 drop-shadow-sm">
                  {Math.round(ramadanProgress)}%
                </div>
              </motion.div>
            )} */}
            <motion.button
              onClick={toggleSidebar}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-white text-2xl sm:text-3xl   transition-all duration-300"
            >
              ☰
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: isSidebarOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="fixed inset-y-0 left-0 w-72 sm:w-80 bg-gradient-to-b from-green-800 via-teal-700 to-blue-600 text-white shadow-2xl z-50 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1)_0%,_rgba(0,0,0,0)_70%)] animate-pulse-slow" />
        <div className="relative z-10 p-4 sm:p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl font-extrabold tracking-wide flex items-center"
            >
              {/* <FaMoon className="text-yellow-400 mr-2 sm:mr-3 text-3xl sm:text-4xl animate-spin-slow" /> */}
              <span className="text-white drop-shadow-md">Bedoui</span>
              <span className="text-yellow-400 drop-shadow-md">Elec</span>
            </motion.div>
            <motion.button
              onClick={toggleSidebar}
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="text-2xl sm:text-3xl text-gray-200 hover:text-yellow-400 transition-all duration-300"
            >
              ×
            </motion.button>
          </div>

          <ul className="space-y-3 sm:space-y-4 flex-grow">
            {[
              { path: '/', icon: <IoMdHome />, label: t('navigation.home') },
              { path: '/#mission', icon: <FaCogs />, label: t('navigation.mission') },
              { path: '/#offerings', icon: <FaHandsHelping />, label: t('navigation.offerings') },
              { path: '/#values', icon: <FaRegAddressCard />, label: t('navigation.values') },
              { path: '/works', icon: <IoMdContact />, label: t('navigation.ourWorks') },
              { path: '/about', icon: <IoMdInformationCircle />, label: t('navigation.about') },
              { path: '/contact', icon: <IoMdContact />, label: t('navigation.contact') },
            ].map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <button
                  onClick={() => handleNavigation(item.path)}
                  className="flex items-center text-base sm:text-lg hover:text-yellow-400 w-full text-left py-2 px-3 rounded-lg hover:bg-white/10 transition-all duration-300"
                >
                  <span className="mr-2 sm:mr-3 text-xl sm:text-2xl">{item.icon}</span>
                  {item.label}
                </button>
              </motion.li>
            ))}
            <div className="mt-6 sm:mt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative"
            >
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center justify-between w-full text-white text-sm sm:text-base bg-gradient-to-r from-green-600 to-teal-500 px-4 py-2 sm:py-3 rounded-lg shadow-md hover:from-green-700 hover:to-teal-600 transition-all duration-300"
              >
                <FaGlobe className="text-lg sm:text-xl mr-2 animate-spin-slow" />
                <span>{currentLanguage === 'en' ? 'English' : currentLanguage === 'fr' ? 'Français' : 'العربية'}</span>
                <IoMdArrowDropdown className="text-lg sm:text-xl animate-bounce-slow" />
              </button>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-200"
                >
                  <button
                    onClick={() => changeLanguage('en')}
                    className="flex items-center px-4 py-2 w-full text-left hover:bg-gray-100 transition-all duration-200"
                  >
                    <span role="img" aria-label="English" className="mr-2">🇺🇸</span>
                    English
                  </button>
                  <button
                    onClick={() => changeLanguage('fr')}
                    className="flex items-center px-4 py-2 w-full text-left hover:bg-gray-100 transition-all duration-200"
                  >
                    <span role="img" aria-label="French" className="mr-2">🇫🇷</span>
                    Français
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
          </ul>

          {/* Language Dropdown */}
          
        </div>
      </motion.div>

      {/* Overlay */}
      {isSidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black z-40"
        />
      )}

      {/* Main Content */}
      <main className="pt-16">{children}</main>
    </div>
  );
};

export default Layout;