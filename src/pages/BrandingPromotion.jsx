import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const BrandingPromotion = () => {
  // Branding packages data
  const brandingPackages = [
    {
      id: 1,
      title: 'Complete Brand Activation',
      price: '₹1,50,000 - ₹3,00,000',
      description: 'Comprehensive branding solution for maximum visibility',
      features: [
        'Custom logo and visual identity design',
        'Social media marketing campaign',
        'On-ground activation at college events',
        'Content creation (photos, videos, graphics)',
        'Influencer partnerships',
        'Post-campaign analytics report',
        '3-month support and adjustments'
      ]
    },
    {
      id: 2,
      title: 'Digital Promotion',
      price: '₹80,000 - ₹1,50,000',
      description: 'Digital-focused branding strategy to reach online audiences',
      features: [
        'Social media content strategy',
        'Paid advertising campaigns',
        'Influencer collaborations',
        'Content creation (photos, graphics)',
        '2-month campaign management',
        'Performance analytics'
      ]
    },
    {
      id: 3,
      title: 'On-Ground Activation',
      price: '₹50,000 - ₹1,00,000',
      description: 'In-person branding at college events and campus activities',
      features: [
        'Booth design and setup at events',
        'Promotional materials creation',
        'Staff training for brand ambassadors',
        'Interactive activities for engagement',
        'On-site photography and content capture',
        'Post-event summary report'
      ]
    }
  ]

  // Benefits of professional branding
  const benefits = [
    {
      id: 1,
      title: 'Brand Recognition',
      description: 'Build strong brand awareness among college students',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Audience Engagement',
      description: 'Create meaningful connections with your target demographic',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Market Positioning',
      description: 'Establish your brand as a leader in the college market',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Measurable Results',
      description: 'Track and analyze the impact of your branding efforts',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ]

  // Past branding projects
  const pastProjects = [
    {
      id: 1,
      name: 'Tech Startup Launch',
      image: 'https://picsum.photos/id/3/600/400',
      service: 'Complete Brand Activation',
      results: 'Increased brand awareness by 150% among target audience'
    },
    {
      id: 2,
      name: 'Fashion Brand Promotion',
      image: 'https://picsum.photos/id/250/600/400',
      service: 'Digital Promotion',
      results: 'Generated 10,000+ social media impressions in 2 weeks'
    },
    {
      id: 3,
      name: 'Food Festival Activation',
      image: 'https://picsum.photos/id/429/600/400',
      service: 'On-Ground Activation',
      results: 'Engaged with 5,000+ students across 3 college campuses'
    }
  ]

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: "easeOut"
      }
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const cubeFloat = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 100
      }
    })
  }

  // Cube Background Component
  const CubeBackground = () => {
    const cubes = [];
    for (let i = 0; i < 30; i++) {
      cubes.push(
        <motion.div
          key={i}
          className="absolute"
          style={{
            width: `${Math.random() * 60 + 20}px`,
            height: `${Math.random() * 60 + 20}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 4 === 0
              ? 'linear-gradient(45deg, rgba(0, 255, 255, 0.1), transparent)'
              : i % 4 === 1
                ? 'linear-gradient(45deg, rgba(255, 0, 255, 0.1), transparent)'
                : i % 4 === 2
                  ? 'linear-gradient(45deg, rgba(255, 255, 0, 0.1), transparent)'
                  : 'linear-gradient(45deg, rgba(0, 255, 0, 0.1), transparent)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, Math.random() * 0.5 + 0.75, 1]
          }}
          transition={{
            duration: Math.random() * 20 + 10,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      );
    }
    return <>{cubes}</>;
  };

  // Glitch Effect
  const GlitchText = ({ children, className = "" }) => (
    <motion.span
      className={`relative inline-block ${className}`}
      animate={{
        textShadow: [
          "0 0 0px rgba(0, 255, 255, 0)",
          "0 0 10px rgba(0, 255, 255, 0.8)",
          "0 0 0px rgba(0, 255, 255, 0)"
        ]
      }}
      transition={{
        duration: 3,
        repeat: Infinity
      }}
    >
      {children}
      <motion.span
        className="absolute inset-0 text-cyan-400 opacity-70"
        animate={{
          x: [0, -2, 2, 0],
          y: [0, -2, 2, 0]
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatDelay: 5
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );

  return (
    <div className="min-h-screen relative text-white overflow-hidden bg-black">
      {/* Futuristic Animated Background */}
      <div className="absolute inset-0 -z-20">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />

        {/* Cube Pattern */}
        <CubeBackground />

        {/* Neon Particles */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 4 === 0
                ? 'rgba(0, 255, 255, 0.8)'
                : i % 4 === 1
                  ? 'rgba(255, 0, 255, 0.8)'
                  : i % 4 === 2
                    ? 'rgba(255, 255, 0, 0.8)'
                    : 'rgba(0, 255, 0, 0.8)',
              boxShadow: `0 0 ${Math.random() * 10 + 5}px ${i % 4 === 0
                ? 'rgba(0, 255, 255, 0.5)'
                : i % 4 === 1
                  ? 'rgba(255, 0, 255, 0.5)'
                  : i % 4 === 2
                    ? 'rgba(255, 255, 0, 0.5)'
                    : 'rgba(0, 255, 0, 0.5)'}`
            }}
            animate={{
              y: [0, -Math.random() * 100 - 50, 0],
              opacity: [0.2, 0.8, 0.2]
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

      {/* HERO SECTION - CYBERPUNK THEME */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-20">
        {/* Cyber Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.2'%3E%3Crect x='0' y='0' width='60' height='60'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-1">
              {/* Cyber Badge */}
              <motion.div
                className="inline-block mb-6 p-1"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              >
                <div className="px-6 py-3 bg-black border border-cyan-500/50 rounded-lg backdrop-blur-sm">
                  <span className="text-cyan-400 font-mono text-sm">[BRANDING_SYSTEM]</span>
                </div>
              </motion.div>

              {/* Main Heading with Glitch Effect */}
              <div className="mb-8">
                <motion.h1
                  className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="block text-white">DIGITAL</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mt-2">
                    <GlitchText>BRAND</GlitchText>
                  </span>
                  <span className="block text-white mt-2">MATRIX</span>
                </motion.h1>
              </div>

              {/* Description */}
              <motion.p
                className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl font-mono"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <span className="text-cyan-400">&gt;</span> Initialize brand protocol for <span className="text-cyan-400 font-semibold">college students</span>
              </motion.p>

              {/* Cyber Action Buttons */}
              <motion.div
                className="flex flex-wrap gap-6 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.a
                  href="https://forms.google.com/branding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="px-8 py-4 bg-black border-2 border-cyan-500 rounded-lg relative overflow-hidden">
                    <span className="relative z-10 text-cyan-400 font-mono font-semibold">INITIATE</span>
                    <motion.div
                      className="absolute inset-0 bg-cyan-500/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.a>

                <motion.a
                  href="#packages"
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="px-8 py-4 bg-black border-2 border-purple-500 rounded-lg relative overflow-hidden">
                    <span className="relative z-10 text-purple-400 font-mono font-semibold">PROTOCOLS</span>
                    <motion.div
                      className="absolute inset-0 bg-purple-500/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.a>
              </motion.div>

              {/* Cyber Stats */}
              <motion.div
                className="flex gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {[
                  { value: '∞', label: 'POTENTIAL' },
                  { value: '99.9%', label: 'UPTIME' },
                  { value: '24/7', label: 'SUPPORT' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="relative group"
                    whileHover={{ y: -10 }}
                  >
                    <div className="px-4 py-3 bg-black/50 backdrop-blur-sm border border-gray-800/50 rounded-lg">
                      <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 font-mono">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-500 font-mono mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Column - Cyber Visual */}
            <div className="lg:col-span-1 relative flex items-center justify-center">
              {/* Central Cube */}
              <motion.div
                className="relative"
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <div className="w-72 h-72 bg-black border-2 border-cyan-500/50 flex items-center justify-center relative overflow-hidden">
                  <div className="text-8xl">🌐</div>
                  {/* Cyber Lines */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-full h-0.5 bg-cyan-500/30"
                      style={{
                        top: `${(i + 1) * 12.5}%`,
                        transformOrigin: 'left center'
                      }}
                      animate={{
                        scaleX: [0, 1, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 2,
                        delay: i * 0.2,
                        repeat: Infinity,
                        repeatDelay: 2
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Orbiting Cubes */}
              {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * Math.PI * 2;
                const distance = 200;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;

                return (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%',
                      x: '-30px',
                      y: '-30px'
                    }}
                    animate={{
                      x: x - 30,
                      y: y - 30,
                      rotate: 360
                    }}
                    transition={{
                      rotate: {
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                      },
                      x: {
                        duration: 8,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                      },
                      y: {
                        duration: 8,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                      }
                    }}
                  >
                    <div className="w-16 h-16 bg-black border-2 border-purple-500/50 flex items-center justify-center">
                      <div className="text-2xl">
                        {['📱', '🎨', '📊', '📣', '👥', '🏆'][i]}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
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

      {/* BRANDING PACKAGES SECTION - CYBER GRID */}
      <section id="packages" className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 to-purple-900/10 backdrop-blur-sm -z-10"></div>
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
              <GlitchText>SYSTEM PROTOCOLS</GlitchText>
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4 font-mono"
              variants={fadeInUp}
            >
              <span className="text-cyan-400">&gt;</span> Select your branding configuration
            </motion.p>
          </motion.div>

          {/* Cyber Grid Layout */}
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {brandingPackages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  className="relative"
                  variants={cubeFloat}
                  custom={i}
                  whileHover={{ y: -15, scale: 1.03 }}
                >
                  <div className="w-full h-full bg-black/80 backdrop-blur-md border-2 border-gray-800/50 hover:border-cyan-500/50 transition-all duration-300 p-8 flex flex-col items-center justify-center text-center">
                    <div className="text-4xl mb-4">
                      {i === 0 ? '🚀' : i === 1 ? '💻' : '🎪'}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white font-mono">{pkg.title}</h3>
                    <div className={`text-2xl font-bold mb-4 font-mono ${i === 0 ? 'text-cyan-400' :
                        i === 1 ? 'text-purple-400' :
                          'text-pink-400'
                      }`}>{pkg.price}</div>
                    <p className="text-gray-400 text-sm mb-4 font-mono">{pkg.description}</p>

                    <ul className="space-y-2 mb-6 w-full">
                      {pkg.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start text-left">
                          <span className="text-cyan-400 mr-2 font-mono">&gt;</span>
                          <span className="text-gray-300 text-xs font-mono">{feature}</span>
                        </li>
                      ))}
                      {pkg.features.length > 3 && (
                        <li className="text-xs text-gray-500 font-mono">+{pkg.features.length - 3} more features</li>
                      )}
                    </ul>

                    <motion.a
                      href="https://forms.google.com/branding"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-block w-full text-center px-4 py-2 rounded-lg text-sm font-mono font-medium ${i === 0 ? 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/30' :
                          i === 1 ? 'bg-purple-500/20 border border-purple-500/50 text-purple-400 hover:bg-purple-500/30' :
                            'bg-pink-500/20 border border-pink-500/50 text-pink-400 hover:bg-pink-500/30'
                        }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      EXECUTE
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION - TERMINAL LAYOUT */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-pink-900/10 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400"
              variants={fadeInUp}
            >
              <GlitchText>ADVANTAGE MODULES</GlitchText>
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4 font-mono"
              variants={fadeInUp}
            >
              <span className="text-purple-400">&gt;</span> System benefits and capabilities
            </motion.p>
          </motion.div>

          {/* Terminal Layout */}
          <div className="max-w-6xl mx-auto">
            <div className="bg-black/80 border border-gray-800/50 rounded-lg p-8 font-mono">
              <div className="text-cyan-400 mb-6">
                <span className="text-gray-500">#</span> Loading advantage modules...
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.id}
                    className="bg-black/50 border border-gray-800/50 rounded-lg p-6 hover:border-cyan-500/50 transition-all duration-300"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="text-cyan-400 mb-4">
                      {benefit.icon}
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-white">{benefit.title}</h3>
                    <p className="text-gray-400 text-sm">{benefit.description}</p>
                  </motion.div>
                ))}
              </div>
              <div className="text-green-400 mt-6">
                <span className="text-gray-500">#</span> All modules loaded successfully
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES SECTION - DATA VISUALIZATION */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/10 to-cyan-900/10 backdrop-blur-sm -z-10"></div>

        {/* Parallax Background Elements */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                width: `${Math.random() * 200 + 100}px`,
                height: `${Math.random() * 200 + 100}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `linear-gradient(45deg, rgba(0, 255, 255, 0.05), rgba(255, 0, 255, 0.05))`,
                filter: "blur(40px)"
              }}
              animate={{
                y: [0, Math.random() * 50 - 25, 0],
                x: [0, Math.random() * 50 - 25, 0]
              }}
              transition={{
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>

        <div className="container mx-auto relative z-10">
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
              <GlitchText>MISSION LOGS</GlitchText>
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4 font-mono"
              variants={fadeInUp}
            >
              <span className="text-cyan-400">&gt;</span> Successful deployment records
            </motion.p>
          </motion.div>

          {/* Data Visualization Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pastProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="bg-black/80 backdrop-blur-sm border-2 border-gray-800/50 hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -20 }}
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 px-3 py-1 rounded">
                    <span className="text-cyan-400 font-mono text-xs">LOG #{index + 1}</span>
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <div className="text-cyan-400 mb-2 font-mono text-sm">
                    <span className="text-gray-500">&gt;</span> {project.service}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white font-mono">{project.name}</h3>
                  <div className="mt-4 pt-4 border-t border-gray-800">
                    <div className="text-sm font-medium text-green-400 mb-1 font-mono">OUTPUT:</div>
                    <div className="text-gray-400 font-mono text-sm">{project.results}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION - CYBER TERMINAL */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 backdrop-blur-sm -z-10"></div>

        {/* Terminal Background */}
        <div className="absolute bottom-0 left-0 right-0 h-40">
          <svg viewBox="0 0 1440 320" className="w-full h-full">
            <path
              fill="rgba(0, 255, 255, 0.05)"
              fillOpacity="1"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,112C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                width: `${Math.random() * 200 + 100}px`,
                height: `${Math.random() * 200 + 100}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `linear-gradient(45deg, rgba(0, 255, 255, 0.05), rgba(255, 0, 255, 0.05))`,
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
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              <GlitchText>INITIALIZE PROTOCOL?</GlitchText>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 mb-10 font-mono">
              <span className="text-cyan-400">&gt;</span> Deploy your brand matrix into the digital ecosystem
            </p>

            {/* Terminal Button */}
            <motion.a
              href="https://forms.google.com/branding"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-block px-12 py-4 overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 text-cyan-400 font-mono font-semibold text-lg">DEPLOY NOW</span>
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 z-0"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.5 }}
              />
              {/* Terminal Effect */}
              <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320" height="40">
                <path
                  fill="rgba(0, 255, 255, 0.1)"
                  fillOpacity="1"
                  d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,112C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                ></path>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default BrandingPromotion