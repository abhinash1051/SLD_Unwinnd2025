import React from 'react'
import { motion } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'

const Services = () => {
  // Sample artist data
  const artists = [
    {
      id: 1,
      name: 'DJ Rohit',
      category: 'DJ',
      image: 'https://picsum.photos/id/1005/600/400',
      description: 'Top-rated EDM and Bollywood fusion DJ with 5+ years of experience'
    },
    {
      id: 2,
      name: 'Sarah Khan',
      category: 'Singer',
      image: 'https://picsum.photos/id/1011/600/400',
      description: 'Professional playback singer specializing in Hindi and English tracks'
    },
    {
      id: 3,
      name: 'Comedian Raj',
      category: 'Comedian',
      image: 'https://picsum.photos/id/1025/600/400',
      description: 'Stand-up comedian with a unique style of observational humor'
    },
    {
      id: 4,
      name: 'Pooja Sharma',
      category: 'Influencer',
      image: 'https://picsum.photos/id/1027/600/400',
      description: 'Digital content creator with 2M+ followers across social media platforms'
    },
    {
      id: 5,
      name: 'Live Band Xpress',
      category: 'Band',
      image: 'https://picsum.photos/id/1074/600/400',
      description: 'Versatile live band performing across multiple genres including rock, pop, and fusion'
    },
    {
      id: 6,
      name: 'Rapper Mike',
      category: 'Rapper',
      image: 'https://picsum.photos/id/1025/600/400',
      description: 'Urban hip-hop artist known for energetic performances and original compositions'
    }
  ]

  // Production services data
  const productionServices = [
    {
      title: 'Sound System',
      description: 'High-quality professional sound equipment for events of all sizes',
      icon: '🔊'
    },
    {
      title: 'Stage Setup',
      description: 'Custom stage design and setup according to event requirements',
      icon: '🎭'
    },
    {
      title: 'Lighting',
      description: 'Professional lighting systems to create the perfect ambience',
      icon: '💡'
    },
    {
      title: 'Event Management',
      description: 'Complete event planning and execution services',
      icon: '📋'
    },
    {
      title: 'Backline Equipment',
      description: 'Musical instruments and backline gear for performers',
      icon: '🎸'
    },
    {
      title: 'AV Solutions',
      description: 'Audio-visual equipment rental and technical support',
      icon: '📹'
    }
  ]

  // Package data for sponsorship and branding
  const sponsorshipPackages = [
    {
      title: 'Platinum Package',
      price: '₹5,00,000+',
      description: 'Exclusive title sponsorship with maximum brand visibility',
      features: [
        'Logo placement on all event materials',
        'Main stage branding',
        'Social media promotions',
        'VIP access for brand representatives',
        'Exclusive press coverage'
      ]
    },
    {
      title: 'Gold Package',
      price: '₹3,00,000 - ₹5,00,000',
      description: 'Premium sponsorship with significant brand presence',
      features: [
        'Logo placement on key event materials',
        'Stage backdrop branding',
        'Social media shoutouts',
        'VIP passes for brand team',
        'Post-event analytics report'
      ]
    },
    {
      title: 'Silver Package',
      price: '₹1,00,000 - ₹3,00,000',
      description: 'Standard sponsorship with targeted brand exposure',
      features: [
        'Logo on event website and app',
        'Banner placements',
        'Social media mentions',
        'Event merchandise branding',
        'Post-event thank you note'
      ]
    }
  ]

  const brandingPackages = [
    {
      title: 'Complete Brand Activation',
      price: 'Custom Quote',
      description: 'End-to-end brand activation solution for maximum impact',
      features: [
        'Custom booth design and setup',
        'Interactive brand engagement activities',
        'Social media campaigns',
        'Influencer collaborations',
        'Performance marketing'
      ]
    },
    {
      title: 'Digital Promotion',
      price: 'Custom Quote',
      description: 'Comprehensive digital marketing package',
      features: [
        'Social media advertising',
        'Content creation',
        'Email marketing',
        'Influencer partnerships',
        'Analytics and reporting'
      ]
    },
    {
      title: 'On-Ground Activation',
      price: 'Custom Quote',
      description: 'In-person brand engagement at college events',
      features: [
        'Event booth setup',
        'Product sampling',
        'Brand ambassadors',
        'Interactive games and contests',
        'Data collection'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-primary">
      {/* Page Banner */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary z-0"></div>
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                background: i % 2 === 0 ? '#06b6d4' : '#8b5cf6',
                width: `${Math.random() * 150 + 30}px`,
                height: `${Math.random() * 150 + 30}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 80 - 40],
                y: [0, Math.random() * 80 - 40],
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-4 z-10 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 neon-gradient">Our Services</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive solutions for all your event needs and brand promotion requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sponsorship Section */}
      <section id="sponsorship" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Sponsorship</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-4xl">
              Connect with top brands for event sponsorship opportunities. We help bridge the gap between college events and potential sponsors, ensuring mutually beneficial partnerships. Our team has extensive experience in securing sponsorships for various college festivals and events.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sponsorshipPackages.map((pkg, index) => (
              <motion.div
                key={index}
                className="bg-primary rounded-xl overflow-hidden shadow-xl border border-gray-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2 text-white">{pkg.title}</h3>
                  <div className="text-accent text-3xl font-bold mb-6">{pkg.price}</div>
                  <p className="text-gray-400 mb-6">{pkg.description}</p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="h-6 w-6 text-accent mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="https://forms.google.com/sponsorship" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block w-full text-center bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
                  >
                    Apply for Sponsorship
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Food Stalls Section */}
      <section id="food-stalls" className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Food Stalls</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-4xl">
              Set up food stalls at college events and reach a wide audience. We provide comprehensive solutions for food vendors looking to participate in college festivals, including stall allocation, logistics support, and promotional assistance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-secondary rounded-xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-6 text-white">Benefits of Food Stalls</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="bg-accent/20 p-3 rounded-lg mr-4">
                      <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg mb-1">Large Audience Reach</h4>
                      <p className="text-gray-400">College events attract thousands of students, providing excellent exposure for your food brand.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-accent2/20 p-3 rounded-lg mr-4">
                      <svg className="h-6 w-6 text-accent2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg mb-1">Logistical Support</h4>
                      <p className="text-gray-400">We handle all the logistics, including stall setup, power supply, and waste management.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-accent3/20 p-3 rounded-lg mr-4">
                      <svg className="h-6 w-6 text-accent3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg mb-1">Marketing Assistance</h4>
                      <p className="text-gray-400">Promote your food stall through event marketing channels to maximize footfall.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-accent/20 p-3 rounded-lg mr-4">
                      <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg mb-1">Flexible Packages</h4>
                      <p className="text-gray-400">Choose from various stall sizes and locations to suit your budget and requirements.</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-8">
                  <a 
                    href="https://forms.google.com/food-stalls" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300"
                  >
                    Book a Food Stall
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <img src="https://picsum.photos/id/292/600/400" alt="Food Stall" className="w-full h-48 object-cover rounded-lg" />
                <img src="https://picsum.photos/id/431/600/400" alt="Food Festival" className="w-full h-64 object-cover rounded-lg" />
              </div>
              <div className="space-y-4 pt-8">
                <img src="https://picsum.photos/id/312/600/400" alt="Food Court" className="w-full h-64 object-cover rounded-lg" />
                <img src="https://picsum.photos/id/493/600/400" alt="Food Variety" className="w-full h-48 object-cover rounded-lg" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Branding & Promotion Section */}
      <section id="branding" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Branding & Promotion</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-4xl">
              Comprehensive brand activation packages for maximum visibility. Our team of marketing experts will help create customized branding solutions tailored to your specific needs and target audience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandingPackages.map((pkg, index) => (
              <motion.div
                key={index}
                className="bg-primary rounded-xl overflow-hidden shadow-xl border border-gray-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2 text-white">{pkg.title}</h3>
                  <div className="text-accent text-2xl font-bold mb-6">{pkg.price}</div>
                  <p className="text-gray-400 mb-6">{pkg.description}</p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="h-6 w-6 text-accent mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="https://forms.google.com/branding" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block w-full text-center bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
                  >
                    Get Custom Quote
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Services Section */}
      <section id="google" className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Google Services</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-4xl">
              Google reviews and download services to enhance your online presence. We help businesses improve their online visibility through strategic Google services management.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div
              className="bg-secondary rounded-xl p-8 border border-gray-800"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-accent/20 rounded-full mr-4">
                  <svg className="h-8 w-8 text-accent" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white">Google Reviews Management</h3>
              </div>
              <p className="text-gray-400 mb-6">
                Improve your business reputation with our professional Google reviews management services. We help you get more positive reviews and effectively respond to customer feedback.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Review generation strategies</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Professional response templates</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Review monitoring and analytics</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Negative review mitigation</span>
                </li>
              </ul>
              <a 
                href="https://forms.google.com/google-reviews" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
              >
                Get Google Reviews
              </a>
            </motion.div>
            
            <motion.div
              className="bg-secondary rounded-xl p-8 border border-gray-800"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-accent2/20 rounded-full mr-4">
                  <svg className="h-8 w-8 text-accent2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="7 10 12 15 17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white">Google Download Services</h3>
              </div>
              <p className="text-gray-400 mb-6">
                Enhance your online presence with our Google download services. We help you optimize your content for Google search and improve your rankings.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent2 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Content optimization for Google</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent2 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Google My Business optimization</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent2 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Local SEO optimization</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-accent2 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Google Analytics integration</span>
                </li>
              </ul>
              <a 
                href="https://forms.google.com/google-downloads" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-accent2 to-accent3 hover:from-accent3 hover:to-accent text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
              >
                Get Google Downloads
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Artist & Production Section */}
      <section id="artist" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Artist & Production</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-4xl">
              Book top artists and get professional event production services. We have a wide network of talented artists and provide comprehensive production solutions for events of all sizes.
            </p>
          </motion.div>

          {/* Artist Tabs */}
          <div className="mb-16">
            <Tabs defaultValue="all" className="w-full">
              <div className="flex justify-center mb-8">
                <TabsList className="bg-primary p-1 rounded-full">
                  <TabsTrigger value="all" className="rounded-full px-6 py-2">All Artists</TabsTrigger>
                  <TabsTrigger value="singers" className="rounded-full px-6 py-2">Singers</TabsTrigger>
                  <TabsTrigger value="djs" className="rounded-full px-6 py-2">DJs</TabsTrigger>
                  <TabsTrigger value="comedians" className="rounded-full px-6 py-2">Comedians</TabsTrigger>
                  <TabsTrigger value="influencers" className="rounded-full px-6 py-2">Influencers</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="all" className="mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {artists.map((artist, index) => (
                    <motion.div
                      key={artist.id}
                      className="bg-primary rounded-xl overflow-hidden shadow-xl border border-gray-800"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
                    >
                      <div className="relative">
                        <img 
                          src={artist.image} 
                          alt={artist.name} 
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-accent text-white text-sm font-medium px-3 py-1 rounded-full">
                          {artist.category}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2 text-white">{artist.name}</h3>
                        <p className="text-gray-400 mb-6">{artist.description}</p>
                        <a 
                          href="https://forms.google.com/artist-booking" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-block w-full text-center bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300"
                        >
                          Book Now
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
              
              {/* Other tabs would filter artists by category, similar to the 'all' tab */}
              {['singers', 'djs', 'comedians', 'influencers'].map(category => (
                <TabsContent key={category} value={category} className="mt-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {artists
                      .filter(artist => artist.category.toLowerCase() === category.replace('s', ''))
                      .map((artist, index) => (
                        <motion.div
                          key={artist.id}
                          className="bg-primary rounded-xl overflow-hidden shadow-xl border border-gray-800"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
                        >
                          {/* Same content as 'all' tab */}
                          <div className="relative">
                            <img 
                              src={artist.image} 
                              alt={artist.name} 
                              className="w-full h-64 object-cover"
                            />
                            <div className="absolute top-4 right-4 bg-accent text-white text-sm font-medium px-3 py-1 rounded-full">
                              {artist.category}
                            </div>
                          </div>
                          <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 text-white">{artist.name}</h3>
                            <p className="text-gray-400 mb-6">{artist.description}</p>
                            <a 
                              href="https://forms.google.com/artist-booking" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="inline-block w-full text-center bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300"
                            >
                              Book Now
                            </a>
                          </div>
                        </motion.div>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Production Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-white">Production Services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {productionServices.map((service, index) => (
                <motion.div
                  key={index}
                  className="bg-primary p-6 rounded-xl border border-gray-800"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)' }}
                >
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <h4 className="text-xl font-bold mb-3 text-white">{service.title}</h4>
                  <p className="text-gray-400">{service.description}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <a 
                href="https://forms.google.com/production-services" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300"
              >
                Book Production Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary z-0"></div>
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                background: i % 2 === 0 ? '#06b6d4' : '#8b5cf6',
                width: `${Math.random() * 150 + 30}px`,
                height: `${Math.random() * 150 + 30}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 80 - 40],
                y: [0, Math.random() * 80 - 40],
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Ready to Book Our Services?</h2>
            <p className="text-xl text-gray-300 mb-10">
              Contact us today to discuss your specific requirements and get a custom quote for your event
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="/contact"
                className="btn bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.a>
              <motion.a
                href="https://forms.google.com/general-inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-primary border-2 border-accent text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:bg-accent/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request a Quote
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services