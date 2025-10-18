import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const FoodStalls = () => {
  // Food stall types and packages
  const foodStallPackages = [
    {
      id: 1,
      title: 'Premium Food Stall',
      price: '₹50,000 - ₹75,000',
      description: 'Large stall with premium location and enhanced branding opportunities',
      features: [
        '15x10 ft stall space',
        'Premium location with high foot traffic',
        'Custom branding options',
        'Included electricity and water supply',
        'Marketing support on social media',
        'Event merchandise branding',
        'Priority entry and setup',
        '5 staff passes'
      ]
    },
    {
      id: 2,
      title: 'Standard Food Stall',
      price: '₹30,000 - ₹50,000',
      description: 'Medium-sized stall with good visibility and basic amenities',
      features: [
        '10x10 ft stall space',
        'Strategic location in food court area',
        'Basic branding options',
        'Included electricity and water supply',
        'Social media mention',
        '3 staff passes'
      ]
    },
    {
      id: 3,
      title: 'Mini Food Stall',
      price: '₹15,000 - ₹30,000',
      description: 'Compact stall for startups and smaller food businesses',
      features: [
        '8x8 ft stall space',
        'Shared amenities with neighboring stalls',
        'Limited branding options',
        'Included electricity',
        '2 staff passes'
      ]
    }
  ]

  // Benefits of booking food stalls
  const benefits = [
    {
      id: 1,
      title: 'College Event Exposure',
      description: 'Reach thousands of college students and faculty members',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292V15M15 21v-6a3 3 0 10-6 0v6a2 2 0 11-4 0v-6a3 3 0 016 0v6a2 2 0 104 0zm3-18c.015-.34.208-.646.477-.859a4 4 0 013.523 3.523c.213.27.519.464.859.477h.003a4.003 4.003 0 01-3.527 3.527c-.27.213-.464.519-.476.859h-.003a4 4 0 01-3.523-3.523c-.213-.269-.52-.463-.859-.477H8.47c-.339.014-.648.218-.86.48A4 4 0 014 8.646v.003c0 .34.208.646.477.859a4.002 4.002 0 003.523 3.523c.214.27.519.464.859.476h.003a4.003 4.003 0 003.527-3.527c.27-.213.464-.519.476-.859h.003a4.003 4.003 0 003.523-3.523c.214-.27.419-.57.6-1.023.026-.098.04-.2.04-.314v-.001a.996.996 0 00-.04-.312c-.181-.453-.386-.926-.599-1.023z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Logistical Support',
      description: 'We handle all the logistics from setup to teardown',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Marketing Assistance',
      description: 'Promote your stall across our event channels',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Secure Payment System',
      description: 'Transparent pricing and secure payment processing',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    }
  ]

  // Past successful food stalls
  const pastFoodStalls = [
    {
      id: 1,
      name: 'Burger Delight',
      image: 'https://picsum.photos/id/292/600/400',
      event: 'Annual Cultural Festival',
      feedback: '"Great foot traffic and excellent organization. Our sales exceeded expectations!"'
    },
    {
      id: 2,
      name: 'Pizza Paradise',
      image: 'https://picsum.photos/id/292/600/400',
      event: 'TechFest 2023',
      feedback: '"We received amazing exposure and made valuable connections with students."'
    },
    {
      id: 3,
      name: 'Dessert Heaven',
      image: 'https://picsum.photos/id/292/600/400',
      event: 'Sports Meet 2023',
      feedback: '"Perfect opportunity to test our new menu items with a young audience."'
    }
  ]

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

  const plateFloat = {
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

  // Plate Background Component
  const PlateBackground = () => {
    const plates = [];
    for (let i = 0; i < 30; i++) {
      plates.push(
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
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
    return <>{plates}</>;
  };

  return (
    <div className="min-h-screen relative text-white overflow-hidden">
      {/* Unique Animated Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-gray-900 to-black">
        {/* Plate Pattern */}
        <PlateBackground />

        {/* Floating Food Particles */}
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

      {/* HERO SECTION - UNIQUE PLATE DESIGN */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-20">
        {/* Plate Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.2'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-1">
              {/* Plate Badge */}
              <motion.div
                className="inline-block mb-6"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-cyan-400 font-medium text-sm">FOOD STALLS</span>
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
                  <span className="block text-white">Culinary</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mt-2">
                    Showcase
                  </span>
                  <span className="block text-white mt-2">Excellence</span>
                </motion.h1>
              </div>

              {/* Description */}
              <motion.p
                className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Present your culinary creations to <span className="text-cyan-400 font-semibold">thousands of hungry students</span> at our vibrant college events.
              </motion.p>

              {/* Plate Action Buttons */}
              <motion.div
                className="flex flex-wrap gap-6 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.a
                  href="https://forms.google.com/foodstalls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-40 h-40 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-semibold">Book Now</span>
                  </div>
                </motion.a>

                <motion.a
                  href="#packages"
                  className="relative flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-40 h-40 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                    <span className="text-white font-semibold">Packages</span>
                  </div>
                </motion.a>
              </motion.div>

              {/* Plate Stats */}
              <motion.div
                className="flex gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {[
                  { value: '50+', label: 'Food Vendors' },
                  { value: '100+', label: 'Events' },
                  { value: '50K+', label: 'Students' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="relative flex flex-col items-center justify-center"
                    whileHover={{ y: -10 }}
                  >
                    <div className="w-24 h-24 rounded-full bg-black/30 backdrop-blur-sm border border-gray-700/50 flex flex-col items-center justify-center">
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

            {/* Right Column - Plate Visual */}
            <div className="lg:col-span-1 relative flex items-center justify-center">
              {/* Central Plate */}
              <motion.div
                className="relative"
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <div className="w-72 h-72 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-sm border-2 border-cyan-500/30 flex items-center justify-center">
                  <div className="text-8xl">🍔</div>
                </div>
              </motion.div>

              {/* Orbiting Food Items */}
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
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border-2 border-blue-500/30 flex items-center justify-center">
                      <div className="text-4xl">
                        {['🍕', '🌮', '🥗', '🍜', '🍰', '🍦'][i]}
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

      {/* FOOD STALL PACKAGES SECTION - PLATE GRID */}
      <section id="packages" className="py-16 sm:py-24 px-4 sm:px-6 relative">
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
              Our Food Stall Packages
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Flexible packages to accommodate different business sizes and budgets
            </motion.p>
          </motion.div>

          {/* Plate Grid Layout */}
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {foodStallPackages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  className="relative"
                  variants={plateFloat}
                  custom={i}
                  whileHover={{ y: -15, scale: 1.03 }}
                >
                  <div className="w-full h-full bg-black/50 backdrop-blur-md rounded-full border-2 border-purple-800/50 hover:border-cyan-500/50 transition-all duration-300 p-8 flex flex-col items-center justify-center text-center">
                    <div className="text-4xl mb-4">
                      {i === 0 ? '🍽️' : i === 1 ? '🥘' : '🍱'}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{pkg.title}</h3>
                    <div className={`text-2xl font-bold mb-4 ${i === 0 ? 'text-cyan-400' :
                      i === 1 ? 'text-purple-400' :
                        'text-amber-400'
                      }`}>{pkg.price}</div>
                    <p className="text-gray-300 text-sm mb-4">{pkg.description}</p>

                    <ul className="space-y-2 mb-6 w-full">
                      {pkg.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg className="h-4 w-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-300 text-xs">{feature}</span>
                        </li>
                      ))}
                      {pkg.features.length > 3 && (
                        <li className="text-xs text-gray-500">+{pkg.features.length - 3} more features</li>
                      )}
                    </ul>

                    <motion.a
                      href="https://forms.google.com/foodstalls"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-block w-full text-center px-4 py-2 rounded-full text-sm font-medium ${i === 0 ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500' :
                        i === 1 ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500' :
                          'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500'
                        }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Book Now
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION - DIAGONAL CARDS */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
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
              Why Book With Us
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
              variants={fadeInUp}
            >
              Discover the benefits of showcasing your food business at our college events
            </motion.p>
          </motion.div>

          {/* Diagonal Card Layout */}
          <div className="max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                className={`mb-16 flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {/* Icon with Plate Clip */}
                <motion.div
                  className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden flex items-center justify-center"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="w-48 h-48 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-sm border-2 border-cyan-500/30 flex items-center justify-center">
                    <div className="text-6xl">
                      {index === 0 ? '👥' :
                        index === 1 ? '🚚' :
                          index === 2 ? '📢' :
                            '💳'}
                    </div>
                  </div>
                </motion.div>

                {/* Content */}
                <div className="w-full md:w-3/5 p-8">
                  <h3 className="text-2xl font-bold mb-4 text-white">{benefit.title}</h3>
                  <p className="text-gray-300 mb-6">{benefit.description}</p>

                  <motion.a
                    href="https://forms.google.com/foodstalls"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More
                  </motion.a>
                </div>
              </motion.div>
            ))}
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
              Hear from our past food stall partners
            </motion.p>
          </motion.div>

          {/* Parallax Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pastFoodStalls.map((stall, index) => (
              <motion.div
                key={stall.id}
                className="bg-black/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -20 }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={stall.image}
                    alt={stall.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6 flex-grow">
                  <div className="text-cyan-400 mb-2">{stall.event}</div>
                  <h3 className="text-xl font-bold mb-3 text-white">{stall.name}</h3>
                  <p className="text-gray-400 italic">"{stall.feedback}"</p>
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
              Ready to Showcase Your Food?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-10">
              Book your food stall today and get ready to serve thousands of hungry college students
            </p>

            {/* Wave Button */}
            <motion.a
              href="https://forms.google.com/foodstalls"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-block px-12 py-4 overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 text-white font-semibold text-lg">Book Now</span>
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

export default FoodStalls