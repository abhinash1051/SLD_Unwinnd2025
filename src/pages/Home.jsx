import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  // Animation variants
  const floatIn = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  }

  const pulse = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        repeat: Infinity,
        repeatType: "reverse"
      }
    }
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const whyChooseUs = [
    { icon: '🌟', title: 'Targeted Audience', description: 'Reach the right students and maximize impact.' },
    { icon: '🚀', title: 'Professional Execution', description: 'Flawless event execution by experienced teams.' },
    { icon: '💎', title: 'Cost-Effective', description: 'Solutions that fit your budget without compromising quality.' },
    { icon: '🤝', title: 'Collaborative Approach', description: 'We co-create with you for the best outcome.' },
    { icon: '🌌', title: 'Innovative Ideas', description: 'Unique, creative concepts that stand out.' },
    { icon: '📡', title: 'Measurable Results', description: 'Clear metrics to track performance and ROI.' }
  ]

  const ourServices = [
    {
      id: 'sponsorship',
      title: 'Sponsorship',
      description: 'Strategic partnerships that elevate your brand presence',
      icon: '🏆',
      link: '/sponsorship',
      color: 'from-cyan-500 to-blue-500',
      bgPattern: 'bg-pattern-1'
    },
    {
      id: 'food-stalls',
      title: 'Food Stalls',
      description: 'Culinary experiences that delight event attendees',
      icon: '🍔',
      link: '/foodstalls',
      color: 'from-purple-500 to-pink-500',
      bgPattern: 'bg-pattern-2'
    },
    {
      id: 'branding',
      title: 'Branding & Promotion',
      description: 'Creative campaigns that make your brand memorable',
      icon: '🚀',
      link: '/brandingpromotion',
      color: 'from-blue-500 to-indigo-500',
      bgPattern: 'bg-pattern-3'
    },
    {
      id: 'google',
      title: 'Google Services',
      description: 'Boost your digital footprint with expert optimization',
      icon: '🔍',
      link: '/googleservices',
      color: 'from-indigo-500 to-purple-500',
      bgPattern: 'bg-pattern-4'
    },
    {
      id: 'artist',
      title: 'Artist & Production',
      description: 'Star performances that create unforgettable moments',
      icon: '🎤',
      link: '/artistproduction',
      color: 'from-pink-500 to-rose-500',
      bgPattern: 'bg-pattern-5'
    },
    {
      id: 'internships',
      title: 'Internships',
      description: 'Career opportunities that shape future leaders',
      icon: '🎓',
      link: '/internships',
      color: 'from-emerald-500 to-teal-500',
      bgPattern: 'bg-pattern-6'
    }
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Event Coordinator',
      content: 'SLD Venture transformed our college fest into a massive success. Their attention to detail and professional execution exceeded our expectations.',
      image: 'https://images.unsplash.com/flagged/photo-1571367034861-e6729ad9c2d5?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      name: 'Rahul Verma',
      role: 'Brand Manager',
      content: 'The branding and promotion services provided by SLD Venture helped us reach our target audience effectively. Highly recommended!',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      name: 'Ananya Patel',
      role: 'Student Intern',
      content: 'My internship experience with SLD Venture was incredible. I gained practical skills and mentorship that helped me kickstart my career.',
      image: 'https://plus.unsplash.com/premium_photo-1682092039530-584ae1d9da7f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kaWFuJTIwcGVvcGxlfGVufDB8fDB8fHww'
    }
  ]

  const stats = [
    { value: '500+', label: 'Events Managed' },
    { value: '100+', label: 'Brand Partners' },
    { value: '50K+', label: 'Students Reached' },
    { value: '95%', label: 'Client Satisfaction' }
  ]

  // Hero features for additional content
  const heroFeatures = [
    { icon: '🎯', title: 'Precision Targeting', description: 'Connect with the right student demographic' },
    { icon: '💡', title: 'Creative Solutions', description: 'Innovative concepts that captivate audiences' },
    { icon: '📊', title: 'Measurable Impact', description: 'Track ROI with detailed analytics' },
    { icon: '🌐', title: 'Nationwide Reach', description: 'Access to colleges across the country' }
  ]

  // Hero stats for the new design
  const heroStats = [
    { value: '500+', label: 'Events' },
    { value: '100+', label: 'Brands' },
    { value: '50K+', label: 'Students' },
    { value: '95%', label: 'Satisfaction' }
  ]

  return (
    <div className="min-h-screen relative text-white overflow-x-hidden">
      {/* Block-based Background with Animation Filters */}
      <div className="absolute inset-0 -z-20 bg-black">
        {/* Animated Grid Blocks */}
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-1 p-1 opacity-20">
          {[...Array(72)].map((_, i) => (
            <motion.div
              key={i}
              className="bg-gradient-to-br from-cyan-500 to-blue-500"
              animate={{
                opacity: [0.1, 0.8, 0.1],
                filter: [
                  "hue-rotate(0deg) brightness(1)",
                  "hue-rotate(90deg) brightness(1.5)",
                  "hue-rotate(180deg) brightness(1)",
                  "hue-rotate(270deg) brightness(1.5)",
                  "hue-rotate(360deg) brightness(1)"
                ]
              }}
              transition={{
                duration: Math.random() * 10 + 5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>

        {/* Floating Filter Blocks */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-lg"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `linear-gradient(45deg, rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.3), rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.1))`,
              filter: "blur(20px) contrast(1.5)"
            }}
            animate={{
              x: [0, Math.random() * 200 - 100, 0],
              y: [0, Math.random() * 200 - 100, 0],
              rotate: [0, Math.random() * 360, 0],
              scale: [1, Math.random() * 1.5 + 0.5, 1]
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}
      </div>

      {/* HERO SECTION - ALTERNATE DESIGN */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Floating Shapes */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                width: `${Math.random() * 200 + 50}px`,
                height: `${Math.random() * 200 + 50}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                clipPath: Math.random() > 0.5
                  ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                  : "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
                background: `linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1))`,
                filter: "blur(15px) brightness(1.5)"
              }}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.6, 0.2]
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}

          {/* Animated Particles */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, ${Math.random() * 0.7 + 0.3})`,
                boxShadow: `0 0 ${Math.random() * 10 + 2}px rgba(100, 150, 255, 0.5)`
              }}
              animate={{
                y: [0, -Math.random() * 100 - 50, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, Math.random() * 1.5 + 0.5, 1]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Hero Content - New Overlapping Layout */}
        <div className="container mx-auto px-4 sm:px-6 z-10 max-w-7xl" style={{ marginTop: "90px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-7">
              {/* Badge */}
              <motion.div
                className="inline-block px-4 py-2 mb-6 bg-gradient-to-r from-cyan-900/50 to-purple-900/50 border border-cyan-500/30 rounded-full backdrop-blur-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-cyan-400 font-medium text-sm">INNOVATIVE COLLEGE EXPERIENCES</span>
              </motion.div>

              {/* Main Heading with Split Text */}
              <div className="mb-8">
                <motion.h1
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="block text-white">Transform</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mt-2">
                    College Events
                  </span>
                  <span className="block text-white mt-2">& Careers</span>
                </motion.h1>
              </div>

              {/* Description with Highlighted Text */}
              <motion.p
                className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                We create <span className="text-cyan-400 font-semibold">unforgettable experiences</span> that connect students with brands, artists, and opportunities. From <span className="text-purple-400 font-semibold">epic events</span> to <span className="text-blue-400 font-semibold">career-launching internships</span>.
              </motion.p>

              {/* Action Buttons with Icons */}
              <motion.div
                className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {[
                  { href: '/sponsorship', text: 'Get Sponsorship', icon: '🏆', color: 'from-cyan-600 to-blue-600' },
                  { href: '/collaborations', text: 'Collaborate', icon: '🤝', color: 'from-purple-600 to-pink-600' },
                  { href: '/internships', text: 'Find Internships', icon: '🎓', color: 'from-blue-600 to-indigo-600' }
                ].map((btn, i) => (
                  <motion.a
                    key={i}
                    href={btn.href}
                    className={`px-6 py-3 rounded-xl bg-gradient-to-r ${btn.color} text-white font-semibold shadow-lg relative overflow-hidden group flex items-center justify-center`}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 25px 5px rgba(0, 255, 255, 0.5)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mr-2 text-xl">{btn.icon}</span>
                    <span>{btn.text}</span>
                    <motion.span
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                  </motion.a>
                ))}
              </motion.div>

              {/* Quick Stats */}
              {/* <motion.div
                className="grid grid-cols-2 sm:grid-cols-4 gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {heroStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-3 rounded-lg bg-black/30 backdrop-blur-sm border border-gray-700/50"
                    whileHover={{ y: -5, borderColor: "#22d3ee" }}
                  >
                    <div className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div> */}
            </div>

            {/* Right Column - Visual Elements */}
            <div className="lg:col-span-5 relative min-h-[300px] flex flex-col items-center justify-center lg:block">
              {/* Floating Card 1 */}
              <motion.div
                className="w-full max-w-xs h-56 sm:h-64 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-sm mb-6 lg:mb-0 lg:absolute lg:top-0 lg:right-0 lg:w-64 lg:h-64"
                initial={{ opacity: 0, x: 50, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                whileHover={{ y: -10, rotate: -2 }}
              >
                <div className="text-3xl sm:text-4xl mb-3">🎯</div>
                <h3 className="text-base sm:text-lg font-bold text-cyan-400 mb-2">Precision Targeting</h3>
                <p className="text-xs sm:text-sm text-gray-300">Connect with the right student demographic for maximum impact</p>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div
                className="w-full max-w-xs h-52 sm:h-56 bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm lg:absolute lg:bottom-10 lg:left-0 lg:w-56 lg:h-56"
                initial={{ opacity: 0, x: -50, rotate: -5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                whileHover={{ y: -10, rotate: 2 }}
              >
                <div className="text-3xl sm:text-4xl mb-3">🚀</div>
                <h3 className="text-base sm:text-lg font-bold text-purple-400 mb-2">Innovation</h3>
                <p className="text-xs sm:text-sm text-gray-300">Creative solutions that captivate and engage audiences</p>
              </motion.div>

              {/* Floating Particles */}
              <div className="absolute inset-0 hidden lg:block">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      width: `${Math.random() * 8 + 2}px`,
                      height: `${Math.random() * 8 + 2}px`,
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      background: `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, 0.8)`
                    }}
                    animate={{
                      y: [0, -Math.random() * 30 - 10, 0],
                      opacity: [0.2, 1, 0.2]
                    }}
                    transition={{
                      duration: Math.random() * 3 + 2,
                      repeat: Infinity,
                      repeatType: "reverse",
                      delay: Math.random() * 2
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Feature Pills */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {heroFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="px-3 py-2 rounded-full bg-gray-800/50 border border-gray-700/50 text-gray-300 text-xs sm:text-sm flex items-center"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(56, 189, 248, 0.2)",
                  borderColor: "#38bdf8",
                  color: "#38bdf8"
                }}
                transition={{ duration: 0.3 }}
              >
                <span className="mr-2">{feature.icon}</span>
                {feature.title}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-8 h-12 rounded-full border-2 border-cyan-500/50 flex justify-center p-1">
            <motion.div
              className="w-2 h-2 bg-cyan-500 rounded-full"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-4 sm:p-6 rounded-xl bg-black/50 backdrop-blur-sm border border-cyan-800/50"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, borderColor: "#22d3ee" }}
              >
                <motion.div
                  className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {stat.value}
                </motion.div>
                <motion.div
                  className="text-gray-300 mt-2 text-sm sm:text-base"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                >
                  {stat.label}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400"
              variants={fadeInUp}
            >
              Why Choose Us
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              We provide exceptional services that help you achieve your goals
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-4">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={i}
                className="p-6 rounded-xl bg-black/50 backdrop-blur-md border border-purple-800/50 hover:border-cyan-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, backgroundColor: "rgba(30, 30, 40, 0.7)" }}
              >
                <motion.div
                  className="text-3xl sm:text-4xl mb-4"
                  whileHover={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-300 text-sm sm:text-base">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-indigo-900/20 backdrop-blur-sm -z-10"></div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl"
              style={{
                width: `${Math.random() * 300 + 100}px`,
                height: `${Math.random() * 300 + 100}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 10 + 5,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
        </div>

        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-center mb-4 sm:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
          initial="hidden"
          whileInView="visible"
          variants={floatIn}
          viewport={{ once: true }}
        >
          Our Services
        </motion.h2>

        <motion.p
          className="text-center text-gray-300 max-w-2xl mx-auto mb-12 sm:mb-16 px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Discover our comprehensive range of services designed to elevate your college events and career opportunities
        </motion.p>

        {/* Magnetic Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {ourServices.map((service, index) => (
            <motion.div
              key={service.id}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Card Container */}
              <motion.div
                className="relative h-72 rounded-2xl overflow-hidden cursor-pointer"
                whileHover={{
                  y: -20,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Background Pattern */}
                <div className={`absolute inset-0 ${service.bgPattern} opacity-10`}></div>

                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20`}></div>

                {/* Card Content */}
                <div className="relative z-10 h-full p-8 flex flex-col">
                  {/* Floating Icon */}
                  <motion.div
                    className="text-6xl mb-6 self-center"
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    {service.icon}
                  </motion.div>

                  {/* Title and Description */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-3 text-white">{service.title}</h3>
                    <p className="text-gray-300 mb-6">{service.description}</p>
                  </div>

                  {/* Link Button - Reveals on Hover */}
                  <motion.div
                    className="mt-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <a
                      href={service.link}
                      className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group/link"
                    >
                      <span className="mr-2">Explore Service</span>
                      <motion.span
                        className="inline-block"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        →
                      </motion.span>
                    </a>
                  </motion.div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm"></div>
              </motion.div>

              {/* Glow Effect on Hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${service.color.split(' ')[0].replace('from-', '')}40, transparent 70%)`,
                  filter: "blur(20px)"
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>

        {/* Service Category Pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {['Events', 'Branding', 'Digital', 'Talent', 'Education'].map((category, i) => (
            <motion.span
              key={i}
              className="px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700/50 text-gray-300 text-sm"
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(56, 189, 248, 0.2)",
                borderColor: "#38bdf8",
                color: "#38bdf8"
              }}
              transition={{ duration: 0.3 }}
            >
              {category}
            </motion.span>
          ))}
        </motion.div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              What Our Clients Say
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
              Hear from our satisfied clients and partners
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-4">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-black/50 backdrop-blur-sm border border-purple-800/50 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, backgroundColor: "rgba(30, 30, 40, 0.7)" }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-cyan-500/30"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">{testimonial.name}</h3>
                    <p className="text-cyan-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic text-sm">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/30 to-purple-900/30 backdrop-blur-sm -z-10"></div>

        {/* Animated Filter Blocks */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-lg"
              style={{
                width: `${Math.random() * 200 + 100}px`,
                height: `${Math.random() * 200 + 100}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `linear-gradient(45deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1))`,
                filter: "blur(30px) contrast(1.5)"
              }}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.3, 1],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>

        <div className="container mx-auto text-center relative z-10 px-4">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400"
            initial="hidden"
            whileInView="visible"
            variants={floatIn}
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p
            className="text-gray-300 max-w-xl mx-auto mb-8 text-lg"
            initial="hidden"
            whileInView="visible"
            variants={floatIn}
          >
            Partner with us to make your next event or project a resounding success.
          </motion.p>
          <motion.a
            href="/contact"
            className="relative inline-block px-8 py-4 rounded-lg text-white font-semibold overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 z-0"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.5 }}
            />
            <span className="relative z-10">Contact Us</span>
          </motion.a>
        </div>
      </section>
    </div>
  )
}

export default Home