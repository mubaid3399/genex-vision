'use client';

import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaHeart, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const programs = [
    { name: 'Arts & Crafts', href: '#programs' },
    { name: 'Music & Dance', href: '#programs' },
    { name: 'Sports & PE', href: '#programs' },
    { name: 'Language Arts', href: '#programs' },
    { name: 'Mathematics', href: '#programs' },
    { name: 'Drama & Theater', href: '#programs' },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, href: '#', color: 'hover:bg-blue-600' },
    { icon: <FaTwitter />, href: '#', color: 'hover:bg-sky-500' },
    { icon: <FaInstagram />, href: '#', color: 'hover:bg-pink-600' },
    { icon: <FaYoutube />, href: '#', color: 'hover:bg-red-600' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 text-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.3, 1] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="relative w-14 h-14 rounded-full overflow-hidden shadow-lg">
                <Image
                  src="/images/genex-logo.png"
                  alt="GenX Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                  GenX Vision
                </span>
                <span className="text-xs text-gray-300">System</span>
              </div>
            </motion.div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Nurturing young minds with quality education, creative learning, and endless fun since 2004.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`bg-white/10 backdrop-blur-sm p-3 rounded-full ${social.color} transition-all duration-300`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="transition-all duration-300"
                >
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-pink-400 transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="text-pink-400">▸</span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
              Our Programs
            </h3>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="transition-all duration-300"
                >
                  <a
                    href={program.href}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="text-orange-400">▸</span>
                    {program.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-pink-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Kot Sultan, Pakistan
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="text-purple-400 mt-1 flex-shrink-0" />
                <a href="tel:+923001234567" className="text-gray-300 hover:text-purple-400 transition-colors">
                  +92 300 1234567
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-orange-400 mt-1 flex-shrink-0" />
                <a href="mailto:info@genxschool.com" className="text-gray-300 hover:text-orange-400 transition-colors">
                  info@genxschool.com
                </a>
              </li>
            </ul>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <p className="text-gray-300 mb-3 text-sm">Subscribe to our newsletter</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Subscribe
                </motion.button>
              </form>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <span>© {currentYear} GenX Vision System. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <FaHeart className="text-pink-500" />
            </motion.div>
            <span>for children&apos;s future</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-pink-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
