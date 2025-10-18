import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'

const Brands = () => {
  // Sample brand data
  const brands = [
    {
      id: 1,
      name: 'Tech Mahindra',
      logo: 'https://picsum.photos/id/1/200/100',
      description: 'Global IT services and consulting company'
    },
    {
      id: 2,
      name: 'Coca-Cola',
      logo: 'https://picsum.photos/id/2/200/100',
      description: 'Leading beverage company'
    },
    {
      id: 3,
      name: 'Nike',
      logo: 'https://picsum.photos/id/3/200/100',
      description: 'Global sports footwear and apparel brand'
    },
    {
      id: 4,
      name: 'Google',
      logo: 'https://picsum.photos/id/4/200/100',
      description: 'Tech giant specializing in search engine and digital services'
    },
    {
      id: 5,
      name: 'Samsung',
      logo: 'https://picsum.photos/id/5/200/100',
      description: 'Multinational electronics company'
    },
    {
      id: 6,
      name: 'Flipkart',
      logo: 'https://picsum.photos/id/6/200/100',
      description: 'Leading Indian e-commerce platform'
    },
    {
      id: 7,
      name: 'Puma',
      logo: 'https://picsum.photos/id/7/200/100',
      description: 'German multinational corporation specializing in sportswear'
    },
    {
      id: 8,
      name: 'Swiggy',
      logo: 'https://picsum.photos/id/8/200/100',
      description: 'Indian online food ordering and delivery platform'
    },
    {
      id: 9,
      name: 'Zomato',
      logo: 'https://picsum.photos/id/9/200/100',
      description: 'Indian restaurant aggregator and food delivery company'
    }
  ]

  const partnerships = [
    {
      id: 1,
      title: 'Title Sponsorship',
      description: 'Major partnerships providing primary financial support for events',
      count: 15
    },
    {
      id: 2,
      title: 'Brand Collaborations',
      description: 'Joint marketing initiatives and promotional campaigns',
      count: 25
    },
    {
      id: 3,
      title: 'Event Associations',
      description: 'Official partners for various college festivals and events',
      count: 40
    },
    {
      id: 4,
      title: 'Success Stories',
      description: 'Brands that have seen significant growth through our partnerships',
      count: 32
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

  const staggerContainer = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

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
            <h1 className="text-4xl md:text-6xl font-bold mb-4 neon-gradient">Our Partner Brands</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the esteemed brands that have partnered with SLD Venture to create memorable college events and successful marketing campaigns
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partnership Stats */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerships.map((partnership, index) => (
              <motion.div
                key={partnership.id}
                className="bg-primary/50 p-8 rounded-xl text-center border border-gray-800"
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                variants={fadeInUp}
                whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="text-4xl font-bold mb-3 text-accent">{partnership.count}+</div>
                <h3 className="text-xl font-bold mb-2 text-white">{partnership.title}</h3>
                <p className="text-gray-400">{partnership.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Brands We've Worked With</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our portfolio includes collaborations with some of the most recognized brands in various industries
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {brands.map((brand, index) => (
              <motion.div
                key={brand.id}
                variants={fadeInUp}
                custom={index}
                whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)' }}
              >
                <Card className="bg-secondary border-gray-800 overflow-hidden hover:border-accent transition-all duration-300">
                  <div className="p-6">
                    <div className="flex justify-center mb-6">
                      <div className="h-24 w-auto flex items-center justify-center">
                        <img 
                          src={brand.logo} 
                          alt={brand.name} 
                          className="max-h-full max-w-full object-contain hover-scale"
                        />
                      </div>
                    </div>
                    <CardContent className="text-center">
                      <h3 className="text-xl font-bold mb-2 text-white">{brand.name}</h3>
                      <p className="text-gray-400">{brand.description}</p>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">What Our Partners Say</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Feedback from the brands we've collaborated with
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-primary p-8 rounded-xl border border-gray-800"
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="text-gray-300 italic mb-6">"Working with SLD Venture has been exceptional. Their understanding of college audiences and execution capabilities made our brand activation a huge success."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <img src="https://picsum.photos/id/1005/100/100" alt="Brand Representative" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Rohan Sharma</h4>
                  <p className="text-accent text-sm">Marketing Director, Tech Mahindra</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-primary p-8 rounded-xl border border-gray-800"
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="text-gray-300 italic mb-6">"The team at SLD Venture delivered beyond our expectations. Our brand visibility among college students increased significantly through their strategic campaigns."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <img src="https://picsum.photos/id/1011/100/100" alt="Brand Representative" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Sarah Khan</h4>
                  <p className="text-accent text-sm">Brand Manager, Coca-Cola</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-primary p-8 rounded-xl border border-gray-800"
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="text-gray-300 italic mb-6">"SLD Venture has a unique approach to college event partnerships. Their professionalism and creative ideas helped us achieve our marketing objectives effectively."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <img src="https://picsum.photos/id/1025/100/100" alt="Brand Representative" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Rajesh Patel</h4>
                  <p className="text-accent text-sm">Regional Head, Nike India</p>
                </div>
              </div>
            </motion.div>
          </div>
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
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-gradient">Partner With Us</h2>
            <p className="text-xl text-gray-300 mb-10">
              Join our network of esteemed brands and leverage our expertise in college event management and brand promotions
            </p>
            <motion.a
              href="https://forms.google.com/partnership" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-accent to-accent2 hover:from-accent2 hover:to-accent3 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Become a Partner
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Brands;