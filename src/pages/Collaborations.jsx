import React from 'react'
import { motion } from 'framer-motion'

const Collaborations = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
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

  const hexagonFloat = {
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

  // Why collaborate with us data
  const whyCollaborate = [
    {
      icon: '🌐',
      title: 'Extensive Network',
      description: 'Access to our wide network of colleges, students, and industry professionals.'
    },
    {
      icon: '🚀',
      title: 'Amplified Reach',
      description: 'Reach thousands of college students across Delhi NCR and beyond.'
    },
    {
      icon: '🤝',
      title: 'Mutual Growth',
      description: 'Create win-win partnerships that benefit both your brand and our audience.'
    },
    {
      icon: '💡',
      title: 'Innovative Ideas',
      description: 'Collaborate on creative campaigns and events that stand out from the crowd.'
    },
    {
      icon: '📈',
      title: 'Measurable Results',
      description: 'Track the success of our collaborations with detailed analytics.'
    },
    {
      icon: '🎯',
      title: 'Targeted Audience',
      description: 'Connect with your ideal demographic through our focused college events.'
    }
  ]

  // Collaboration opportunities
  const collaborationOpportunities = [
    {
      id: 'event-partnership',
      title: 'Event Partnership',
      description: 'Partner with us to sponsor or co-organize college events, fests, and workshops.',
      image: 'https://picsum.photos/seed/eventpartner/600/400',
      benefits: [
        'Brand visibility at high footfall events',
        'Direct engagement with target audience',
        'Customized activation opportunities',
        'Social media coverage and promotion'
      ],
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform'
    },
    {
      id: 'brand-collaborations',
      title: 'Brand Collaborations',
      description: 'Collaborate on marketing campaigns, product launches, and brand activations targeting college students.',
      image: 'https://picsum.photos/seed/brandcollab/600/400',
      benefits: [
        'Creative content creation',
        'Influencer partnerships',
        'Product sampling opportunities',
        'Digital marketing integration'
      ],
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform'
    },
    {
      id: 'content-creation',
      title: 'Content Creation',
      description: 'Work with our team to create engaging content for social media, blogs, and other digital platforms.',
      image: 'https://picsum.photos/seed/contentcreation/600/400',
      benefits: [
        'Professional content production',
        'Access to our audience base',
        'SEO-optimized content',
        'Multi-platform content strategy'
      ],
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform'
    },
    {
      id: 'campus-ambassadorship',
      title: 'Campus Ambassadorship',
      description: 'Build a team of campus ambassadors across various colleges to promote your brand and events.',
      image: 'https://picsum.photos/seed/campus/600/400',
      benefits: [
        'On-ground presence in multiple colleges',
        'Student-generated content',
        'Word-of-mouth marketing',
        'Feedback and insights from target audience'
      ],
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform'
    }
  ]

  // Collaboration process
  const collaborationProcess = [
    {
      step: 1,
      title: 'Initial Contact',
      description: 'Reach out to us with your collaboration ideas or requirements.'
    },
    {
      step: 2,
      title: 'Discussion & Planning',
      description: 'We discuss your goals and create a customized collaboration plan.'
    },
    {
      step: 3,
      title: 'Proposal & Agreement',
      description: 'We provide a detailed proposal and finalize the collaboration terms.'
    },
    {
      step: 4,
      title: 'Execution',
      description: 'Our team works with you to execute the collaboration as per the plan.'
    },
    {
      step: 5,
      title: 'Analysis & Feedback',
      description: 'We share detailed analytics and gather feedback for future collaborations.'
    }
  ]

  // Success stories
  const successStories = [
    {
      id: 'story1',
      title: 'Tech Conference Sponsorship',
      client: 'TechNova Solutions',
      description: 'Successfully sponsored and organized a tech conference with 500+ attendees from top engineering colleges.',
      results: '35% increase in brand awareness among target audience, 20+ student hires.',
      image: 'https://picsum.photos/seed/techconference/600/400'
    },
    {
      id: 'story2',
      title: 'College Fest Partnership',
      client: 'YouthCola Beverages',
      description: 'Partnered for 10 college fests across Delhi NCR with activations, sampling, and social media campaigns.',
      results: '15% increase in sales in college campuses, 10k+ social media impressions.',
      image: 'https://picsum.photos/seed/collegefest/600/400'
    },
    {
      id: 'story3',
      title: 'Campus Ambassadorship Program',
      client: 'EduLearn Platform',
      description: 'Established a campus ambassadorship program across 20 colleges with student representatives.',
      results: '40% increase in platform registrations, 5k+ app downloads.',
      image: 'https://picsum.photos/seed/ambassador/600/400'
    }
  ]

  // Hexagon Background Component
  const HexagonBackground = () => {
    const hexagons = [];
    for (let i = 0; i < 30; i++) {
      hexagons.push(
        <motion.div
          key={i}
          className="absolute"
          style={{
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            width: `${Math.random() * 80 + 40}px`,
            height: `${Math.random() * 80 + 40}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `rgba(${Math.floor(Math.random() * 100 + 100)}, ${Math.floor(Math.random() * 100 + 100)}, 255, 0.1)`,
            border: '1px solid rgba(100, 150, 255, 0.2)'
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
    return <>{hexagons}</>;
  };

  return (
    <div className="min-h-screen relative text-white overflow-hidden">
      {/* Unique Animated Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-gray-900 to-black">
        {/* Hexagon Pattern */}
        <HexagonBackground />

        {/* Floating Particles */}
        {[...Array(50)].map((_, i) => (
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

      {/* HERO SECTION - UNIQUE HEXAGON DESIGN */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-20">
        {/* Hexagon Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-1">
              {/* Hexagon Badge */}
              <motion.div
                className="inline-block mb-6"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  width: '120px',
                  height: '120px'
                }}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              >
                <div className="w-full h-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-cyan-400 font-medium text-sm">COLLABORATE</span>
                </div>
              </motion.div>

              {/* Main Heading with Split Text */}
              <div className="mb-8">
                <motion.h1
                  className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="block text-white">Strategic</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mt-2">
                    Partnerships
                  </span>
                  <span className="block text-white mt-2">That Grow</span>
                </motion.h1>
              </div>

              {/* Description */}
              <motion.p
                className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Forge powerful connections with the <span className="text-cyan-400 font-semibold">next generation</span> through our innovative collaboration platform.
              </motion.p>

              {/* Hexagon Action Buttons */}
              <motion.div
                className="flex flex-wrap gap-6 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    width: '180px',
                    height: '180px'
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-full h-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-semibold">Start Now</span>
                  </div>
                </motion.a>

                <motion.a
                  href="#opportunities"
                  className="relative flex items-center justify-center"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    width: '180px',
                    height: '180px'
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                    <span className="text-white font-semibold">Explore</span>
                  </div>
                </motion.a>
              </motion.div>

              {/* Hexagon Stats */}
              <motion.div
                className="flex gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {[
                  { value: '500+', label: 'Events' },
                  { value: '100+', label: 'Partners' },
                  { value: '50K+', label: 'Students' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="relative flex flex-col items-center justify-center"
                    style={{
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                      width: '120px',
                      height: '120px'
                    }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="w-full h-full bg-black/30 backdrop-blur-sm border border-gray-700/50 flex flex-col items-center justify-center">
                      <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Column - Hexagon Visual */}
            <div className="lg:col-span-1 relative flex items-center justify-center">
              {/* Central Hexagon */}
              <motion.div
                className="relative"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  width: '300px',
                  height: '300px'
                }}
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-sm border border-cyan-500/30 flex items-center justify-center">
                  <div className="text-7xl">🤝</div>
                </div>
              </motion.div>

              {/* Orbiting Hexagons */}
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
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                      width: '100px',
                      height: '100px',
                      left: '50%',
                      top: '50%',
                      x: '-50px',
                      y: '-50px'
                    }}
                    animate={{
                      x: x - 50,
                      y: y - 50,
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
                    <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border border-blue-500/30 flex items-center justify-center">
                      <div className="text-3xl">
                        {['🌐', '🚀', '🤝', '💡', '📈', '🎯'][i]}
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

      {/* WHY COLLABORATE SECTION - HEXAGON GRID */}
      <section id="why-collaborate" className="py-16 sm:py-24 px-4 sm:px-6 relative">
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
              Why Collaborate With Us
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Partnering with us offers numerous benefits to help you achieve your brand and marketing goals
            </motion.p>
          </motion.div>

          {/* Hexagon Grid Layout */}
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whyCollaborate.map((item, i) => (
                <motion.div
                  key={i}
                  className="relative"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    height: '280px'
                  }}
                  variants={hexagonFloat}
                  custom={i}
                  whileHover={{ y: -15, scale: 1.03 }}
                >
                  <div className="w-full h-full bg-black/50 backdrop-blur-md border border-purple-800/50 hover:border-cyan-500/50 transition-all duration-300 p-8 flex flex-col items-center justify-center text-center">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">{item.title}</h3>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COLLABORATION OPPORTUNITIES SECTION - DIAGONAL CARDS */}
      <section id="opportunities" className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-indigo-900/20 backdrop-blur-sm -z-10"></div>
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
              Collaboration Opportunities
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Explore various ways to partner with us and achieve your business objectives
            </motion.p>
          </motion.div>

          {/* Diagonal Card Layout */}
          <div className="max-w-6xl mx-auto">
            {collaborationOpportunities.map((opportunity, index) => (
              <motion.div
                key={opportunity.id}
                className={`mb-16 flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {/* Image with Hexagon Clip */}
                <motion.div
                  className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden"
                  style={{
                    clipPath: index % 2 === 0
                      ? 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)'
                      : 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <img
                    src={opportunity.image}
                    alt={opportunity.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Content */}
                <div className="w-full md:w-3/5 p-8">
                  <h3 className="text-2xl font-bold mb-4 text-white">{opportunity.title}</h3>
                  <p className="text-gray-300 mb-6">{opportunity.description}</p>
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-cyan-400 mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {opportunity.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start">
                          <svg className="h-5 w-5 text-cyan-400 mr-2 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-300">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <motion.a
                    href={opportunity.formLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Apply Now
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLABORATION PROCESS SECTION - CIRCULAR LAYOUT */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 backdrop-blur-sm -z-10"></div>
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
              Our Collaboration Process
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              A streamlined process to ensure successful collaborations from start to finish
            </motion.p>
          </motion.div>

          {/* Circular Process Layout */}
          <div className="relative max-w-4xl mx-auto h-96">
            {/* Central Circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-600 to-purple-600 flex items-center justify-center z-10">
              <span className="text-white font-bold text-lg">PROCESS</span>
            </div>

            {/* Process Steps */}
            {collaborationProcess.map((step, index) => {
              const angle = (index / collaborationProcess.length) * Math.PI * 2;
              const distance = 140;
              const x = Math.cos(angle) * distance;
              const y = Math.sin(angle) * distance;

              return (
                <motion.div
                  key={step.step}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    x: x,
                    y: y
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-24 h-24 rounded-full bg-black/50 backdrop-blur-sm border border-cyan-500/30 flex flex-col items-center justify-center">
                    <div className="text-xl font-bold text-cyan-400">{step.step}</div>
                    <div className="text-xs text-white text-center mt-1">{step.title}</div>
                  </div>

                  {/* Connector Line */}
                  <div className="absolute top-1/2 left-1/2 w-1 h-20 bg-gradient-to-b from-cyan-500 to-purple-500 transform -translate-x-1/2 -translate-y-full"
                    style={{
                      transformOrigin: 'bottom center',
                      transform: `translateX(-50%) rotate(${angle + Math.PI / 2}rad)`,
                      height: distance + 20
                    }}
                  />
                </motion.div>
              );
            })}

            {/* Step Details */}
            {collaborationProcess.map((step, index) => {
              const angle = (index / collaborationProcess.length) * Math.PI * 2;
              const distance = 220;
              const x = Math.cos(angle) * distance;
              const y = Math.sin(angle) * distance;

              return (
                <motion.div
                  key={`detail-${step.step}`}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 p-4 bg-black/50 backdrop-blur-sm rounded-xl border border-gray-800"
                  style={{
                    x: x,
                    y: y
                  }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <h3 className="text-lg font-bold mb-2 text-white">{step.title}</h3>
                  <p className="text-sm text-gray-300">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES SECTION - PARALLAX CARDS */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm -z-10"></div>

        {/* Parallax Background Elements */}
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
              Success Stories
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              See how our previous collaborations have helped brands achieve their goals
            </motion.p>
          </motion.div>

          {/* Parallax Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {successStories.map((story, index) => (
              <motion.div
                key={story.id}
                className="bg-black/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -20 }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6 flex-grow">
                  <div className="text-cyan-400 mb-2">Client: {story.client}</div>
                  <h3 className="text-xl font-bold mb-3 text-white">{story.title}</h3>
                  <p className="text-gray-400 mb-4">{story.description}</p>
                  <div className="mt-auto">
                    <div className="text-sm font-medium text-purple-400 mb-1">RESULTS</div>
                    <div className="text-white">{story.results}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION - WAVE DESIGN */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/30 to-purple-900/30 backdrop-blur-sm -z-10"></div>

        {/* Wave Background */}
        <div className="absolute bottom-0 left-0 right-0 h-40">
          <svg viewBox="0 0 1440 320" className="w-full h-full">
            <path
              fill="rgba(6, 182, 212, 0.1)"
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

        <div className="container mx-auto text-center relative z-10 px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={floatIn}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Ready to Collaborate?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-10">
              Partner with us to create impactful campaigns and events that resonate with college students
            </p>

            {/* Wave Button */}
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-block px-12 py-4 overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 text-white font-semibold text-lg">Get in Touch</span>
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 z-0"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.5 }}
              />
              {/* Wave Effect */}
              <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320" height="40">
                <path
                  fill="rgba(255, 255, 255, 0.2)"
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

export default Collaborations