import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const Sponsorship = () => {
  // Sponsorship packages data
  const sponsorshipPackages = [
    {
      id: 1,
      title: 'Platinum Package',
      price: '₹5,00,000+',
      description: 'Exclusive title sponsorship with maximum brand visibility',
      features: [
        'Logo placement on all event materials',
        'Main stage branding',
        'Social media promotions',
        'VIP access for brand representatives',
        'Exclusive press coverage'
      ],
      popular: true
    },
    {
      id: 2,
      title: 'Gold Package',
      price: '₹3,00,000 - ₹5,00,000',
      description: 'Premium sponsorship with significant brand presence',
      features: [
        'Logo placement on key event materials',
        'Stage backdrop branding',
        'Social media shoutouts',
        'VIP passes for brand team',
        'Post-event analytics report'
      ],
      popular: false
    },
    {
      id: 3,
      title: 'Silver Package',
      price: '₹1,00,000 - ₹3,00,000',
      description: 'Standard sponsorship with targeted brand exposure',
      features: [
        'Logo on event website and app',
        'Banner placements',
        'Social media mentions',
        'Event merchandise branding',
        'Post-event thank you note'
      ],
      popular: false
    }
  ]

  // Past successful sponsorships
  const pastSponsorships = [
    {
      id: 1,
      eventName: 'TechFest 2023',
      sponsorName: 'Tech Mahindra',
      eventImage: 'https://picsum.photos/id/180/600/400',
      impact: 'Reached over 10,000 students across 5 colleges'
    },
    {
      id: 2,
      eventName: 'Cultural Festival 2023',
      sponsorName: 'Coca-Cola',
      eventImage: 'https://picsum.photos/id/292/600/400',
      impact: 'Generated 5,000+ social media impressions'
    },
    {
      id: 3,
      eventName: 'Sports Meet 2023',
      sponsorName: 'Nike',
      eventImage: 'https://picsum.photos/id/325/600/400',
      impact: 'Increased brand awareness among 8,000+ students'
    }
  ]

  // Sponsorship process
  const sponsorshipProcess = [
    {
      step: 1,
      title: 'Initial Consultation',
      description: 'We discuss your brand goals and event preferences'
    },
    {
      step: 2,
      title: 'Package Selection',
      description: 'Choose the sponsorship package that best fits your needs'
    },
    {
      step: 3,
      title: 'Customization',
      description: 'Tailor the sponsorship to maximize your brand impact'
    },
    {
      step: 4,
      title: 'Execution',
      description: 'We implement the sponsorship across all event platforms'
    },
    {
      step: 5,
      title: 'Reporting',
      description: 'Receive detailed analytics and insights on campaign performance'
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

  return (
    <div className="min-h-screen relative text-white overflow-hidden">
      {/* Animated Background - Matching Home Page */}
      <div className="absolute inset-0 -z-20 bg-black">
        {/* Animated Grid */}
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-1 p-1 opacity-10">
          {[...Array(72)].map((_, i) => (
            <motion.div
              key={i}
              className="bg-gradient-to-br from-cyan-500 to-blue-500"
              animate={{
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 10 + 5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>

        {/* Floating Elements */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `linear-gradient(45deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1))`,
              filter: "blur(20px) contrast(1.5)"
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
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

      {/* HERO SECTION - SPLIT SCREEN */}
      <section className="relative min-h-screen flex items-center">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-900/50 to-purple-900/50 border border-cyan-500/30 rounded-full text-sm font-medium text-cyan-400">
                  SPONSORSHIP OPPORTUNITIES
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="block text-white">Amplify Your</span>
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mt-2">
                  Brand Impact
                </span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 max-w-lg">
                Partner with us to connect with thousands of college students through strategic event sponsorships. Elevate your brand presence and drive meaningful engagement.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <motion.a
                  href="https://forms.google.com/sponsorship"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold rounded-lg shadow-lg relative overflow-hidden group"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(0, 255, 255, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">Become a Sponsor</span>
                  <motion.span
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.a>

                <motion.a
                  href="#process"
                  className="px-8 py-4 bg-black/30 backdrop-blur-sm text-white font-bold rounded-lg border border-gray-700/50"
                  whileHover={{ scale: 1.05, borderColor: "#22d3ee" }}
                  whileTap={{ scale: 0.95 }}
                >
                  How It Works
                </motion.a>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '500+', label: 'Events' },
                  { value: '100+', label: 'Sponsors' },
                  { value: '50K+', label: 'Students' }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-black/30 backdrop-blur-sm rounded-xl border border-gray-700/50">
                    <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">{stat.value}</div>
                    <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                {/* Main Circle */}
                <motion.div
                  className="w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border-2 border-cyan-500/30 flex items-center justify-center"
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <div className="text-8xl">🏆</div>
                </motion.div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-purple-500/30 flex items-center justify-center"
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <div className="text-4xl">🎯</div>
                </motion.div>

                <motion.div
                  className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border-2 border-blue-500/30 flex items-center justify-center"
                  animate={{
                    y: [0, 20, 0],
                    rotate: [0, -10, 10, 0]
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <div className="text-4xl">📊</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SPONSORSHIP PROCESS SECTION */}
      <section id="process" className="py-20 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Sponsorship Process
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Our streamlined 5-step process to ensure a successful partnership
            </p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            {/* Process Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-purple-500 transform -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-12">
              {sponsorshipProcess.map((step, index) => (
                <motion.div
                  key={step.step}
                  className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-full md:w-1/2 flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white flex items-center justify-center text-2xl font-bold border-4 border-black relative z-10">
                      {step.step}
                    </div>
                  </div>

                  <div className={`w-full md:w-1/2 p-8 bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-800 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="text-2xl font-bold mb-3 text-white">{step.title}</h3>
                    <p className="text-gray-300">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SPONSORSHIP PACKAGES SECTION */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-indigo-900/20 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              Sponsorship Packages
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose the package that best aligns with your brand goals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {sponsorshipPackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                className={`relative rounded-2xl overflow-hidden border-2 ${pkg.popular ? 'border-cyan-500' : 'border-gray-800'} transition-all duration-300`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -20 }}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-center py-2 text-sm font-bold z-10">
                    MOST POPULAR
                  </div>
                )}

                <div className={`p-8 h-full flex flex-col ${pkg.popular ? 'bg-gradient-to-b from-cyan-900/20 to-blue-900/20' : 'bg-black/50 backdrop-blur-sm'}`}>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2 text-white">{pkg.title}</h3>
                    <div className={`text-3xl font-bold ${pkg.popular ? 'text-cyan-400' : 'text-purple-400'}`}>{pkg.price}</div>
                  </div>

                  <p className="text-gray-300 mb-6 text-center">{pkg.description}</p>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="h-5 w-5 text-cyan-400 mr-2 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="https://forms.google.com/sponsorship"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block w-full text-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ${pkg.popular ? 'bg-gradient-to-r from-cyan-600 to-blue-600' : 'bg-gradient-to-r from-purple-600 to-pink-600'} text-white`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Apply Now
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES SECTION */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Success Stories
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Brands that have thrived through our sponsorship opportunities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pastSponsorships.map((story, index) => (
              <motion.div
                key={story.id}
                className="bg-black/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, borderColor: "#22d3ee" }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={story.eventImage}
                    alt={story.eventName}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="text-cyan-400 text-sm font-medium mb-2">
                    {story.sponsorName} × {story.eventName}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{story.eventName}</h3>
                  <p className="text-gray-300">{story.impact}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/30 to-purple-900/30 backdrop-blur-sm -z-10"></div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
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

        <div className="container mx-auto">
          <motion.div
            className="bg-black/50 backdrop-blur-sm rounded-3xl p-12 max-w-4xl mx-auto border border-gray-800 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Ready to Elevate Your Brand?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Join our network of successful sponsors and connect with thousands of college students today
            </p>
            <motion.a
              href="https://forms.google.com/sponsorship"
              target="_blank"
              rel="noopener noreferrer"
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
              <span className="relative z-10">Apply for Sponsorship</span>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Sponsorship