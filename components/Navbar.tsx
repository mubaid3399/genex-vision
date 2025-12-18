'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';
import Image from 'next/image';
import gsap from 'gsap';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navbarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const ctaButtonRef = useRef<HTMLAnchorElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance animation timeline
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Top bar entrance
      tl.from(topBarRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
      });

      // Logo entrance with bounce
      tl.from(logoRef.current, {
        scale: 0,
        rotation: -360,
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.7)',
      }, '-=0.5');

      // Nav links stagger animation
      tl.fromTo(navLinksRef.current,
        {
          y: -30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
        },
        '-=0.6'
      );

      // CTA button entrance
      tl.from(ctaButtonRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
      }, '-=0.4');

      // Logo continuous gentle bounce
      const logoIcon = logoRef.current?.querySelector('.logo-icon');
      if (logoIcon) {
        gsap.to(logoIcon, {
          y: -5,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Logo sparkle rotation
      const logoSparkle = logoRef.current?.querySelector('.logo-sparkle');
      if (logoSparkle) {
        gsap.to(logoSparkle, {
          rotation: 360,
          scale: 1.3,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

    }, navbarRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div ref={navbarRef}>
      {/* Top Info Bar */}
      <div
        ref={topBarRef}
        className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white py-2 px-4 hidden md:block"
      >
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+923001234567" className="flex items-center gap-2 hover:text-yellow-200 transition-colors">
              <FaPhone className="animate-pulse" />
              <span>+92 300 1234567</span>
            </a>
            <a href="mailto:info@genxschool.com" className="flex items-center gap-2 hover:text-yellow-200 transition-colors">
              <FaEnvelope />
              <span>info@genxschool.com</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Open: Mon - Thu | 9:30 AM - 2:30 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-xl py-2'
            : 'bg-white/95 backdrop-blur-sm py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              ref={logoRef}
              className="flex items-center gap-3 group"
            >
              <div className="relative logo-icon">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-14 h-14 rounded-full overflow-hidden shadow-lg"
                >
                  <Image
                    src="/images/genex-logo.png"
                    alt="GenX Logo"
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
                <div className="logo-sparkle absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                  GenX Vision
                </span>
                <span className="text-xs text-gray-600 font-medium">System</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  ref={(el) => { navLinksRef.current[index] = el; }}
                  className="text-gray-700 font-semibold hover:text-transparent hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 hover:bg-clip-text transition-all duration-300 relative group"
                  onMouseEnter={(e) => {
                    gsap.to(e.currentTarget, {
                      y: -3,
                      duration: 0.3,
                      ease: 'power2.out',
                    });
                  }}
                  onMouseLeave={(e) => {
                    gsap.to(e.currentTarget, {
                      y: 0,
                      duration: 0.3,
                      ease: 'power2.out',
                    });
                  }}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-1 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              href="#enroll"
              ref={ctaButtonRef}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(236, 72, 153, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:block bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              Enroll Now
            </motion.a>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-gray-700 text-2xl p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </motion.button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-gray-700 font-semibold hover:text-pink-500 transition-colors py-2 px-4 rounded-lg hover:bg-pink-50"
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.a
                  href="#enroll"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold text-center shadow-lg"
                >
                  Enroll Now
                </motion.a>
              </div>
            </motion.div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
