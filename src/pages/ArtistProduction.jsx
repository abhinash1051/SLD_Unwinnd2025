import { motion, AnimatePresence } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'

const ArtistProduction = () => {
  // Sample artist data
  const artists = {
    singers: [
      {
        id: 1,
        name: 'Anaya Sharma',
        image: 'https://picsum.photos/id/64/600/800',
        genre: 'Pop & Bollywood',
        experience: '5+ years',
        description: 'Versatile singer specializing in pop and Bollywood music with a powerful vocal range.'
      },
      {
        id: 2,
        name: 'Rohan Kapoor',
        image: 'https://picsum.photos/id/91/600/800',
        genre: 'Classical & Indie',
        experience: '7+ years',
        description: 'Trained classical singer with a unique blend of traditional and contemporary styles.'
      },
      {
        id: 3,
        name: 'Zara Khan',
        image: 'https://picsum.photos/id/1027/600/800',
        genre: 'Hip Hop & R&B',
        experience: '4+ years',
        description: 'Dynamic performer known for high-energy hip hop and soulful R&B vocals.'
      }
    ],
    djs: [
      {
        id: 4,
        name: 'DJ Nisha',
        image: 'https://picsum.photos/id/342/600/800',
        genre: 'EDM & Bollywood Remixes',
        experience: '6+ years',
        description: 'Popular DJ known for her energetic sets and crowd-pleasing Bollywood remixes.'
      },
      {
        id: 5,
        name: 'DJ Vortex',
        image: 'https://picsum.photos/id/433/600/800',
        genre: 'Techno & House',
        experience: '8+ years',
        description: 'Underground sensation specializing in techno and deep house music.'
      },
      {
        id: 6,
        name: 'DJ MixMaster',
        image: 'https://picsum.photos/id/464/600/800',
        genre: 'Commercial & Hip Hop',
        experience: '5+ years',
        description: 'Party starter with a perfect blend of commercial hits and hip hop beats.'
      }
    ],
    comedians: [
      {
        id: 7,
        name: 'Rajiv Bajaj',
        image: 'https://picsum.photos/id/488/600/800',
        style: 'Observational Comedy',
        experience: '6+ years',
        description: 'Witty comedian who turns everyday observations into hilarious routines.'
      },
      {
        id: 8,
        name: 'Priya Patel',
        image: 'https://picsum.photos/id/655/600/800',
        style: 'Stand-up & Improv',
        experience: '4+ years',
        description: 'Versatile performer擅长 both scripted stand-up and spontaneous improv comedy.'
      },
      {
        id: 9,
        name: 'Hari Krishnan',
        image: 'https://picsum.photos/id/669/600/800',
        style: 'Clean Comedy',
        experience: '5+ years',
        description: 'Family-friendly comedian who delivers laughter without offensive content.'
      }
    ],
    influencers: [
      {
        id: 10,
        name: 'Aisha Khan',
        image: 'https://picsum.photos/id/674/600/800',
        niche: 'Fashion & Lifestyle',
        followers: '1.2M+',
        description: 'Trendsetting influencer with a massive following in the fashion and lifestyle space.'
      },
      {
        id: 11,
        name: 'Karan Vlogs',
        image: 'https://picsum.photos/id/717/600/800',
        niche: 'Travel & Food',
        followers: '850K+',
        description: 'Adventurous content creator specializing in travel experiences and food reviews.'
      },
      {
        id: 12,
        name: 'TechGuru',
        image: 'https://picsum.photos/id/777/600/800',
        niche: 'Technology',
        followers: '1.5M+',
        description: 'Tech enthusiast who simplifies complex technology for a broad audience.'
      }
    ]
  }

  // Production services data
  const productionServices = [
    {
      id: 1,
      title: 'Sound System',
      description: 'Professional grade sound equipment for crystal clear audio quality',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 000-7.072m2.828 9.9a9 9 0 000-12.728" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Lighting Equipment',
      description: 'State-of-the-art lighting solutions to create the perfect ambiance',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Stage Setup',
      description: 'Professional stage design and setup for memorable performances',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Event Management',
      description: 'End-to-end event planning and execution services',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    }
  ]

  // Benefits of our artist and production services
  const benefits = [
    {
      id: 1,
      title: 'Professional Talent',
      description: 'Access to top-tier artists with proven track records'
    },
    {
      id: 2,
      title: 'High-Quality Production',
      description: 'State-of-the-art equipment for flawless performances'
    },
    {
      id: 3,
      title: 'Custom Solutions',
      description: 'Tailored services to meet your event specific needs'
    },
    {
      id: 4,
      title: 'Seamless Coordination',
      description: 'Experienced team to handle all logistics and arrangements'
    }
  ]

  // Past successful events
  const pastEvents = [
    {
      id: 1,
      name: 'Annual College Fest',
      type: 'Music & Cultural Festival',
      performers: '5+ Artists including Singers, DJs, Comedians',
      attendees: '5,000+ students'
    },
    {
      id: 2,
      name: 'Tech Conference After Party',
      type: 'Corporate Event',
      performers: 'DJ & Live Band',
      attendees: '1,200+ professionals'
    },
    {
      id: 3,
      name: 'Brand Activation Campaign',
      type: 'Marketing Event',
      performers: 'Influencers & Musicians',
      attendees: '3,000+ target audience'
    }
  ]

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const fadeInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const fadeInRight = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  const subtleFloat = {
    y: [-3, 3],
    transition: {
      duration: 6,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  }

  // Subtle Grid Background
  const SubtleGrid = () => {
    return (
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
    )
  }

  // Minimal Card Component
  const MinimalCard = ({ children, className = "" }) => (
    <motion.div
      className={`relative bg-black/40 backdrop-blur-sm border border-gray-800/50 rounded-lg overflow-hidden ${className}`}
      whileHover={{
        y: -5,
        borderColor: "rgba(255, 255, 255, 0.1)",
        transition: { duration: 0.3 }
      }}
    >
      {children}
    </motion.div>
  )

  return (
    <div className="min-h-screen relative text-gray-100 overflow-hidden bg-black">
      {/* Subtle Background */}
      <div className="absolute inset-0 -z-10">
        <SubtleGrid />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-20">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-1">
              {/* Badge */}
              <motion.div
                className="inline-block mb-8"
                initial="hidden"
                animate="visible"
                variants={fadeInLeft}
              >
                <div className="px-4 py-2 bg-gray-900/80 border border-gray-800 rounded-md">
                  <span className="text-gray-400 text-sm font-light tracking-wider">PREMIUM ENTERTAINMENT</span>
                </div>
              </motion.div>

              {/* Main Heading */}
              <div className="mb-8">
                <motion.h1
                  className="text-5xl sm:text-6xl md:text-7xl font-light leading-tight tracking-tight"
                  initial="hidden"
                  animate="visible"
                  variants={fadeInLeft}
                >
                  <span className="block text-gray-100">Artist &</span>
                  <span className="block text-gray-300 mt-2">Production</span>
                  <span className="block text-gray-100 mt-2">Services</span>
                </motion.h1>
              </div>

              {/* Description */}
              <motion.p
                className="text-lg text-gray-400 mb-12 max-w-2xl leading-relaxed"
                initial="hidden"
                animate="visible"
                variants={fadeInLeft}
              >
                Curated talent and professional production services for exceptional events and experiences.
              </motion.p>

              {/* Stats */}
              <motion.div
                className="flex gap-12 mb-16"
                initial="hidden"
                animate="visible"
                variants={fadeInLeft}
              >
                {[
                  { value: '200+', label: 'Artists' },
                  { value: '500+', label: 'Events' },
                  { value: '50K+', label: 'Clients' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    whileHover={{ y: -5 }}
                  >
                    <div className="text-3xl font-light text-gray-100">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-500 mt-1 tracking-wider">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-6"
                initial="hidden"
                animate="visible"
                variants={fadeInLeft}
              >
                <motion.a
                  href="#artists"
                  className="inline-block px-8 py-3 bg-gray-900 border border-gray-800 text-gray-100 rounded-md font-light tracking-wider hover:bg-gray-800 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore Artists
                </motion.a>

                <motion.a
                  href="#production"
                  className="inline-block px-8 py-3 border border-gray-700 text-gray-400 rounded-md font-light tracking-wider hover:border-gray-600 hover:text-gray-300 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Services
                </motion.a>
              </motion.div>
            </div>

            {/* Right Column - Visual */}
            <div className="lg:col-span-1 relative flex items-center justify-center">
              <motion.div
                className="relative"
                initial="hidden"
                animate="visible"
                variants={scaleIn}
              >
                <div className="relative">
                  <div className="w-72 h-72 bg-gray-900/50 border border-gray-800/50 rounded-full flex items-center justify-center">
                    <div className="text-7xl text-gray-700">🎭</div>
                  </div>

                  {/* Subtle Floating Elements */}
                  <motion.div
                    className="absolute -top-8 -left-8 w-16 h-16 bg-gray-900/50 border border-gray-800/50 rounded-full flex items-center justify-center"
                    animate={subtleFloat}
                  >
                    <div className="text-xl text-gray-600">🎵</div>
                  </motion.div>

                  <motion.div
                    className="absolute -top-8 -right-8 w-16 h-16 bg-gray-900/50 border border-gray-800/50 rounded-full flex items-center justify-center"
                    animate={subtleFloat}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="text-xl text-gray-600">🎨</div>
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-8 -left-8 w-16 h-16 bg-gray-900/50 border border-gray-800/50 rounded-full flex items-center justify-center"
                    animate={subtleFloat}
                    transition={{ delay: 1 }}
                  >
                    <div className="text-xl text-gray-600">📱</div>
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-8 -right-8 w-16 h-16 bg-gray-900/50 border border-gray-800/50 rounded-full flex items-center justify-center"
                    animate={subtleFloat}
                    transition={{ delay: 1.5 }}
                  >
                    <div className="text-xl text-gray-600">🎤</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
          animate={subtleFloat}
        >
          <div className="w-6 h-10 rounded-full border border-gray-700 flex justify-center p-1">
            <motion.div
              className="w-1 h-2 bg-gray-500 rounded-full"
              animate={subtleFloat}
            />
          </div>
        </motion.div>
      </section>

      {/* Artists Section */}
      <section id="artists" className="py-20 px-4 sm:px-6 relative">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-light mb-4 text-gray-100">Our Artists</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto px-4">
              Discover our curated selection of exceptional performers
            </p>
          </motion.div>

          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-gray-900/50 p-1 rounded-md">
                <TabsTrigger value="all" className="rounded-md px-6 py-2 data-[state=active]:bg-gray-800 data-[state=active]:text-gray-100">All</TabsTrigger>
                <TabsTrigger value="singers" className="rounded-md px-6 py-2 data-[state=active]:bg-gray-800 data-[state=active]:text-gray-100">Singers</TabsTrigger>
                <TabsTrigger value="djs" className="rounded-md px-6 py-2 data-[state=active]:bg-gray-800 data-[state=active]:text-gray-100">DJs</TabsTrigger>
                <TabsTrigger value="comedians" className="rounded-md px-6 py-2 data-[state=active]:bg-gray-800 data-[state=active]:text-gray-100">Comedians</TabsTrigger>
                <TabsTrigger value="influencers" className="rounded-md px-6 py-2 data-[state=active]:bg-gray-800 data-[state=active]:text-gray-100">Influencers</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="focus:outline-none">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...artists.singers, ...artists.djs, ...artists.comedians, ...artists.influencers].map((artist, index) => (
                  <motion.div
                    key={artist.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scaleIn}
                  >
                    <MinimalCard>
                      <div className="relative h-72 overflow-hidden">
                        <img
                          src={artist.image}
                          alt={artist.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-light mb-2 text-gray-100">{artist.name}</h3>
                        <div className="text-gray-400 text-sm mb-3">
                          {artist.genre || artist.style || artist.niche}
                        </div>
                        <p className="text-gray-500 mb-4 text-sm leading-relaxed">{artist.description}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          <span className="text-xs bg-gray-900 text-gray-400 px-3 py-1 rounded-md">
                            {artist.experience || artist.followers}
                          </span>
                        </div>
                        <motion.a
                          href="https://forms.google.com/artistbooking"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block w-full text-center px-6 py-2 bg-gray-900 border border-gray-800 text-gray-300 rounded-md font-light tracking-wider hover:bg-gray-800 transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Book Now
                        </motion.a>
                      </div>
                    </MinimalCard>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {Object.entries(artists).map(([category, categoryArtists]) => (
              <TabsContent key={category} value={category} className="focus:outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryArtists.map((artist, index) => (
                    <motion.div
                      key={artist.id}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={scaleIn}
                    >
                      <MinimalCard>
                        <div className="relative h-72 overflow-hidden">
                          <img
                            src={artist.image}
                            alt={artist.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-xl font-light mb-2 text-gray-100">{artist.name}</h3>
                          <div className="text-gray-400 text-sm mb-3">
                            {artist.genre || artist.style || artist.niche}
                          </div>
                          <p className="text-gray-500 mb-4 text-sm leading-relaxed">{artist.description}</p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            <span className="text-xs bg-gray-900 text-gray-400 px-3 py-1 rounded-md">
                              {artist.experience || artist.followers}
                            </span>
                          </div>
                          <motion.a
                            href="https://forms.google.com/artistbooking"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block w-full text-center px-6 py-2 bg-gray-900 border border-gray-800 text-gray-300 rounded-md font-light tracking-wider hover:bg-gray-800 transition-all duration-300"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Book Now
                          </motion.a>
                        </div>
                      </MinimalCard>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Production Services */}
      <section id="production" className="py-20 px-4 sm:px-6 relative">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-light mb-4 text-gray-100">Production Services</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto px-4">
              Complete event production solutions for unforgettable experiences
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {productionServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
              >
                <MinimalCard className="p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-gray-900/50 border border-gray-800/50 flex items-center justify-center mb-6 mx-auto">
                    <div className="text-gray-400">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-light mb-3 text-gray-100">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                </MinimalCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <motion.a
              href="https://forms.google.com/productionservices"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-gray-900 border border-gray-800 text-gray-100 rounded-md font-light tracking-wider hover:bg-gray-800 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Request Quote
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-light mb-4 text-gray-100">Why Choose Us</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto px-4">
              Experience the difference with our professional services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
              >
                <MinimalCard className="p-8">
                  <div className="w-10 h-10 rounded-full bg-gray-900/50 border border-gray-800/50 flex items-center justify-center mb-6">
                    <div className="text-gray-400 text-sm">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg font-light mb-3 text-gray-100">{benefit.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{benefit.description}</p>
                </MinimalCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-light mb-4 text-gray-100">Past Events</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto px-4">
              Celebrating successful events we've produced
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
              >
                <MinimalCard>
                  <div className="p-8">
                    <h3 className="text-xl font-light mb-2 text-gray-100">{event.name}</h3>
                    <div className="text-gray-400 text-sm mb-4">
                      {event.type}
                    </div>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500">Performers:</span>
                        <span className="text-gray-300">{event.performers}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500">Attendees:</span>
                        <span className="text-gray-300">{event.attendees}</span>
                      </div>
                    </div>
                  </div>
                </MinimalCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 z-10 text-center relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-light mb-6 text-gray-100">
              Ready to Create Something Exceptional?
            </h2>
            <p className="text-lg text-gray-500 mb-12">
              Let's bring your vision to life with our talented artists and production services
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://forms.google.com/artistbooking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-gray-900 border border-gray-800 text-gray-100 rounded-md font-light tracking-wider hover:bg-gray-800 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book an Artist
              </motion.a>

              <motion.a
                href="https://forms.google.com/productionservices"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 border border-gray-700 text-gray-400 rounded-md font-light tracking-wider hover:border-gray-600 hover:text-gray-300 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Production Quote
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ArtistProduction