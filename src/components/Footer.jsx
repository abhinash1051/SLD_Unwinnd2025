import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import logo from './logos.png';
const Footer = () => {
  // Social media links
  const socialLinks = [
    { icon: <Facebook size={20} />, url: 'https://facebook.com' },
    { icon: <Twitter size={20} />, url: 'https://twitter.com' },
    { icon: <Instagram size={20} />, url: 'https://instagram.com' },
    { icon: <Linkedin size={20} />, url: 'https://linkedin.com' }
  ];

  // Quick links
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Internships', path: '/internships' },
    { name: 'Collaborations', path: '/collaborations' },
    { name: 'Contact', path: '/contact' }
  ];

  // Services links
  const servicesLinks = [
    { name: 'Sponsorship', path: '/services#sponsorship' },
    { name: 'Food Stalls', path: '/services#food-stalls' },
    { name: 'Branding', path: '/services#branding' },
    { name: 'Google Services', path: '/services#google' },
    { name: 'Artist & Production', path: '/services#artist' }
  ];

  // Contact information
  const contactInfo = [
    { icon: <MapPin size={18} />, text: '123 College Street,Rohini, Delhi, India' },
    { icon: <Phone size={18} />, text: '+91-8527483321' },
    { icon: <Mail size={18} />, text: 'team.sldconnect@gmail.com' }
  ];

  return (
    <footer className="relative overflow-hidden bg-black text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {/* Floating Orbs */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, 0.1) 0%, transparent 70%)`,
              filter: "blur(40px)"
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              scale: [1, Math.random() * 1.3 + 0.7, 1]
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}

        {/* Connecting Lines */}
        <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.1 }}>
          {[...Array(5)].map((_, i) => (
            <motion.line
              key={i}
              x1="0"
              y1={`${Math.random() * 100}%`}
              x2="100%"
              y2={`${Math.random() * 100}%`}
              stroke="url(#gradient)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          ))}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>
        </svg>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-grid bg-[length:40px_40px]"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo and Brand */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={logo}
              alt="SLD Connect Logo"
              className="" style={{
                width: '190px',
                marginTop: '-70px',
              }} >
            </img>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering college experiences through innovative events, strategic partnerships, and career opportunities.
            </p>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800/50 border border-gray-700/50 hover:bg-cyan-900/50 hover:border-cyan-500/50 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full mr-3"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full mr-3"></span>
              Our Services
            </h3>
            <ul className="space-y-3">
              {servicesLinks.map((link, index) => (
                <motion.li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center group"
                  >
                    <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full mr-3"></span>
              Stay Connected
            </h3>
            <p className="text-gray-400 mb-4 text-sm">
              Subscribe to our newsletter for updates and opportunities.
            </p>
            <form className="mb-6">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-l-lg text-white text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-gray-800/70 transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-r-lg text-white font-medium text-sm hover:opacity-90 transition-opacity"
                >
                  Join
                </button>
              </div>
            </form>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center text-gray-400 text-sm">
                  <span className="text-cyan-400 mr-3">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Decorative Divider */}
        <motion.div
          className="relative h-px my-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            className="text-gray-500 text-sm mb-4 md:mb-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            © {new Date().getFullYear()} SLD Connect. All rights reserved.
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {[
              { name: 'Privacy Policy', href: '#privacy' },
              { name: 'Terms of Service', href: '#terms' },
              { name: 'Cookie Policy', href: '#cookies' }
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                className="text-gray-500 text-sm hover:text-cyan-400 transition-colors duration-300 relative group"
                whileHover={{ y: -2 }}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating Action Button */}
      {/* <motion.a
        href="#"
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-600 to-purple-600 flex items-center justify-center shadow-lg z-50"
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowRight size={24} />
      </motion.a> */}
    </footer>
  )
}

export default Footer