import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const GoogleServices = () => {
  // Google services data
  const googleServices = [
    {
      id: 1,
      title: 'Google Reviews Management',
      price: '₹20,000 - ₹50,000',
      description: 'Enhance your online reputation with professional review management',
      features: [
        'Review monitoring and alerts',
        'Professional response to reviews',
        'Review generation strategies',
        'Sentiment analysis of customer feedback',
        'Monthly performance reports',
        'Review optimization for better visibility',
        'Crisis management support'
      ],
      icon: (
        <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Google Download Services',
      price: '₹15,000 - ₹40,000',
      description: 'Boost your app downloads and visibility on Google Play Store',
      features: [
        'App store optimization',
        'Targeted download campaigns',
        'Keyword research and optimization',
        'Competitor analysis',
        'Conversion rate optimization',
        'Download tracking and analytics',
        'Regular performance reports'
      ],
      icon: (
        <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      )
    }
  ]

  // Benefits of Google services
  const benefits = [
    {
      id: 1,
      title: 'Increased Visibility',
      description: 'Improve your brand\'s visibility on Google search results',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Enhanced Reputation',
      description: 'Build trust and credibility with positive reviews',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Higher Conversions',
      description: 'Convert more potential customers with a strong online presence',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Data-Driven Insights',
      description: 'Make informed decisions with detailed analytics and reports',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    }
  ]

  // Success metrics
  const successMetrics = [
    { id: 1, value: '300+', label: 'Businesses Helped' },
    { id: 2, value: '4.8', label: 'Average Review Rating' },
    { id: 3, value: '10,000+', label: 'Reviews Managed' },
    { id: 4, value: '500%', label: 'Average Download Increase' }
  ]

  // Previous clients
  const previousClients = [
    {
      id: 1,
      name: 'TechNova Solutions',
      logo: '🚀',
      testimonial: 'Our app downloads increased by 600% in just two months. The team\'s expertise in Google Play optimization is unmatched.',
      author: 'Sarah Johnson, CEO',
      service: 'Google Download Services'
    },
    {
      id: 2,
      name: 'Urban Eats',
      logo: '🍔',
      testimonial: 'They transformed our online reputation completely. Our average rating went from 3.1 to 4.8 stars across all locations.',
      author: 'Michael Chen, Marketing Director',
      service: 'Google Reviews Management'
    },
    {
      id: 3,
      name: 'EduLearn Academy',
      logo: '🎓',
      testimonial: 'The combination of review management and download services helped us establish credibility and drive student enrollments.',
      author: 'Priya Sharma, Founder',
      service: 'Combined Google Services'
    },
    {
      id: 4,
      name: 'FitLife Studios',
      logo: '💪',
      testimonial: 'We saw a 400% increase in app downloads and our Google reviews became our strongest marketing asset.',
      author: 'David Wilson, Operations Manager',
      service: 'Combined Google Services'
    }
  ]

  // Past successful projects
  const pastProjects = [
    {
      id: 1,
      name: 'Café Chain Reputation Management',
      service: 'Google Reviews Management',
      results: 'Increased average rating from 3.2 to 4.7 stars in 3 months'
    },
    {
      id: 2,
      name: 'E-commerce App Growth',
      service: 'Google Download Services',
      results: 'Boosted app downloads by 350% in 6 weeks'
    },
    {
      id: 3,
      name: 'Tech Startup Brand Building',
      service: 'Combined Google Services',
      results: 'Improved search visibility by 200% and increased conversions'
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

  const cardFloat = {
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

  // Floating Particles Background
  const ParticleBackground = () => {
    return (
      <>
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 4 === 0
                ? 'rgba(0, 255, 255, 0.5)'
                : i % 4 === 1
                  ? 'rgba(139, 92, 246, 0.5)'
                  : i % 4 === 2
                    ? 'rgba(255, 255, 0, 0.5)'
                    : 'rgba(0, 255, 0, 0.5)',
              boxShadow: `0 0 ${Math.random() * 10 + 5}px ${i % 4 === 0
                ? 'rgba(0, 255, 255, 0.3)'
                : i % 4 === 1
                  ? 'rgba(139, 92, 246, 0.3)'
                  : i % 4 === 2
                    ? 'rgba(255, 255, 0, 0.3)'
                    : 'rgba(0, 255, 0, 0.3)'}`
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
      </>
    )
  }

  return (
    <div className="min-h-screen relative text-white overflow-hidden bg-black">
      {/* Modern Animated Background */}
      <div className="absolute inset-0 -z-20">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 opacity-50"></div>

        {/* Floating Particles */}
        <ParticleBackground />
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-20">
        {/* Hero Content */}
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-1">
              {/* Badge */}
              <motion.div
                className="inline-block mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="px-6 py-3 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 border border-cyan-500/30 rounded-full backdrop-blur-sm">
                  <span className="text-cyan-400 text-sm font-medium">Google Services</span>
                </div>
              </motion.div>

              {/* Main Heading */}
              <div className="mb-8">
                <motion.h1
                  className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="block text-white">Boost Your</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mt-2">
                    Google Presence
                  </span>
                </motion.h1>
              </div>

              {/* Description */}
              <motion.p
                className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Professional Google Reviews Management and Download Services to enhance your online reputation and increase visibility.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                className="flex flex-wrap gap-6 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.a
                  href="#services"
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg relative overflow-hidden">
                    <span className="relative z-10 text-white font-semibold">Explore Services</span>
                  </div>
                </motion.a>

                <motion.a
                  href="#clients"
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="px-8 py-4 bg-transparent border-2 border-cyan-500 rounded-lg relative overflow-hidden">
                    <span className="relative z-10 text-cyan-400 font-semibold">View Clients</span>
                  </div>
                </motion.a>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="flex gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {[
                  { value: '300+', label: 'Businesses' },
                  { value: '4.8★', label: 'Avg Rating' },
                  { value: '500%', label: 'Growth' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    whileHover={{ y: -5 }}
                  >
                    <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Column - Visual */}
            <div className="lg:col-span-1 relative flex items-center justify-center">
              {/* Central Circle */}
              <motion.div
                className="relative"
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-cyan-600/20 to-purple-600/20 backdrop-blur-sm border-2 border-cyan-500/30 flex items-center justify-center relative overflow-hidden">
                  <div className="text-8xl">🌐</div>
                  {/* Animated Rings */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full border border-cyan-500/30"
                      style={{
                        width: `${(i + 1) * 120}px`,
                        height: `${(i + 1) * 120}px`,
                      }}
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.1, 0.3]
                      }}
                      transition={{
                        duration: 3,
                        delay: i * 0.5,
                        repeat: Infinity
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Orbiting Icons */}
              {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * Math.PI * 2;
                const distance = 180;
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
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-black border-2 border-cyan-500/30 flex items-center justify-center">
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

      {/* Success Metrics */}
      <section className="py-16 bg-gradient-to-b from-gray-900/50 to-black/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {successMetrics.map((metric, index) => (
              <motion.div
                key={metric.id}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                  {metric.value}
                </div>
                <div className="text-gray-400 text-lg">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Services */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 relative">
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
              Our Services
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Comprehensive Google services to boost your online presence
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {googleServices.map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-md border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-600/20 to-purple-600/20 border-2 border-cyan-500/30 flex items-center justify-center mr-4">
                      <div className="text-cyan-400">
                        {service.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{service.title}</h3>
                      <div className="text-xl font-bold text-cyan-400">{service.price}</div>
                    </div>
                  </div>

                  <p className="text-gray-400 mb-6">{service.description}</p>

                  <ul className="space-y-3 mb-8">
                    {service.features.slice(0, 4).map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="https://forms.google.com/googleservices"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full text-center px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white rounded-lg font-medium transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {service.title === 'Google Reviews Management' ? 'Get Reviews' : 'Get Downloads'}
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits of Google Services */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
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
              Why Choose Us
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Benefits of working with our Google services experts
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-sm border border-gray-700/50 rounded-xl p-8 text-center hover:border-cyan-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-600/20 to-purple-600/20 border-2 border-cyan-500/30 flex items-center justify-center mx-auto mb-6">
                  <div className="text-cyan-400">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous Clients Section */}
      <section id="clients" className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-400"
              variants={fadeInUp}
            >
              Our Clients
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Success stories from businesses we've helped grow
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {previousClients.map((client, index) => (
              <motion.div
                key={client.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-md border border-gray-700/50 hover:border-pink-500/50 transition-all duration-300 rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="text-5xl mr-4">{client.logo}</div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{client.name}</h3>
                      <div className="text-pink-400 text-sm">{client.service}</div>
                    </div>
                  </div>
                  <div className="mb-6 p-6 bg-gray-900/50 rounded-xl">
                    <p className="text-gray-300 italic text-lg">"{client.testimonial}"</p>
                  </div>
                  <div className="text-gray-500 text-sm">— {client.author}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Projects */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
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
              Case Studies
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Real results from our Google services
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pastProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col h-full"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -20 }}
              >
                <div className="p-8 flex-grow">
                  <div className="text-cyan-400 mb-3 text-sm font-medium">
                    {project.service}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white">{project.name}</h3>
                  <div className="mt-auto pt-6 border-t border-gray-700">
                    <div className="text-sm font-medium text-green-400 mb-2">Results:</div>
                    <div className="text-gray-300">{project.results}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 backdrop-blur-sm -z-10"></div>

        <div className="container mx-auto text-center relative z-10 px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Ready to Grow Your Business?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-10">
              Let's discuss how our Google services can help you achieve your goals
            </p>

            <motion.a
              href="https://forms.google.com/googleservices"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-12 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white rounded-full font-medium text-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default GoogleServices