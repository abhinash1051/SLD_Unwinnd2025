import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react'

const Contact = () => {
  // Form state with validation
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  // Validate email function
  const isValidEmail = (email) => {
    const re = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/
    return re.test(email)
  }

  // Form validation function
  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message should be at least 10 characters long'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (validateForm()) {
      setIsSubmitting(true)

      try {
        // Simulate API call with timeout
        await new Promise(resolve => setTimeout(resolve, 1500))

        // In a real application, you would send the form data to your backend here
        console.log('Form submitted:', formData)

        // Show success message and reset form
        setSubmitSuccess(true)
        setFormData({ name: '', email: '', message: '' })

        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false)
        }, 5000)

      } catch (error) {
        console.error('Error submitting form:', error)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  // Contact information
  const contactDetails = [
    {
      icon: <Mail className="h-6 w-6 text-cyan-400" />,
      title: 'Email Us',
      value: 'info@sldventure.com',
      link: 'mailto:info@sldventure.com'
    },
    {
      icon: <Phone className="h-6 w-6 text-purple-400" />,
      title: 'Call Us',
      value: '+91 123 456 7890',
      link: 'tel:+911234567890'
    },
    {
      icon: <MapPin className="h-6 w-6 text-pink-400" />,
      title: 'Visit Us',
      value: '123 College Street, Delhi, India',
      link: 'https://maps.google.com/?q=123+College+Street+Delhi+India'
    }
  ]

  // Social media links
  const socialLinks = [
    {
      icon: <Facebook className="h-6 w-6" />,
      url: 'https://facebook.com/sldventure',
      label: 'Facebook'
    },
    {
      icon: <Twitter className="h-6 w-6" />,
      url: 'https://twitter.com/sldventure',
      label: 'Twitter'
    },
    {
      icon: <Instagram className="h-6 w-6" />,
      url: 'https://instagram.com/sldventure',
      label: 'Instagram'
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      url: 'https://linkedin.com/company/sldventure',
      label: 'LinkedIn'
    }
  ]

  // Custom Input Component
  const Input = ({ className, ...props }) => (
    <input
      className={`w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 ${className || ''}`}
      {...props}
    />
  )

  // Custom Textarea Component
  const Textarea = ({ className, ...props }) => (
    <textarea
      className={`w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 ${className || ''}`}
      {...props}
    />
  )

  // Custom Button Component
  const Button = ({ className, children, ...props }) => (
    <button
      className={`w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  )

  // Custom Card Components
  const Card = ({ className, children, ...props }) => (
    <div className={`bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden ${className || ''}`} {...props}>
      {children}
    </div>
  )

  const CardContent = ({ className, children, ...props }) => (
    <div className={className || ''} {...props}>
      {children}
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Page Banner */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black z-0"></div>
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
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Contact Us
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Have a question or want to work with us? Get in touch with our team
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form and Map Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900/50 to-black/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                Get in Touch
              </h2>

              <Card className="border-gray-800">
                <CardContent className="p-6">
                  {submitSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-green-900/30 border border-green-500 p-6 rounded-lg text-center"
                    >
                      <div className="text-green-500 text-4xl mb-4">✓</div>
                      <h3 className="text-xl font-bold text-green-500 mb-2">Message Sent Successfully!</h3>
                      <p className="text-gray-300">
                        Thank you for reaching out. We'll get back to you as soon as possible.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name Field */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`${errors.name ? 'border-red-500' : ''}`}
                          placeholder="Enter your name"
                        />
                        {errors.name && (
                          <div className="flex items-center text-red-500 text-sm">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.name}
                          </div>
                        )}
                      </div>

                      {/* Email Field */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`${errors.email ? 'border-red-500' : ''}`}
                          placeholder="Enter your email"
                        />
                        {errors.email && (
                          <div className="flex items-center text-red-500 text-sm">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.email}
                          </div>
                        )}
                      </div>

                      {/* Message Field */}
                      <div className="space-y-2">
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300">
                          Message
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          className={`${errors.message ? 'border-red-500' : ''}`}
                          placeholder="Enter your message"
                        />
                        {errors.message && (
                          <div className="flex items-center text-red-500 text-sm">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.message}
                          </div>
                        )}
                      </div>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center justify-center"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Map and Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                  Contact Information
                </h2>

                {/* Contact Details */}
                <div className="space-y-6 mb-10">
                  {contactDetails.map((detail, index) => (
                    <motion.a
                      key={index}
                      href={detail.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start p-4 rounded-lg bg-gray-900/50 hover:bg-gray-900/70 transition-all duration-300 border border-gray-800"
                      whileHover={{ x: 5 }}
                    >
                      <div className="mt-1 mr-4">{detail.icon}</div>
                      <div>
                        <div className="text-sm text-gray-400">{detail.title}</div>
                        <div className="text-lg font-medium text-white">{detail.value}</div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Social Media Links */}
                <div className="mb-10">
                  <h3 className="text-xl font-bold mb-4 text-white">Follow Us</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((link, index) => (
                      <motion.a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-900/50 hover:bg-cyan-500/20 transition-all duration-300 border border-gray-800"
                        whileHover={{ y: -5, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title={link.label}
                      >
                        {link.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Map Container */}
              <div className="rounded-xl overflow-hidden shadow-lg border border-gray-800">
                <h3 className="text-xl font-bold p-6 bg-gray-900/50 text-white">Our Location</h3>
                {/* This is a placeholder map image. In a real application, you would integrate a Google Maps component. */}
                <div className="relative h-80 bg-gray-900">
                  <img
                    src="https://picsum.photos/id/1031/800/400"
                    alt="Location Map"
                    className="w-full h-full object-cover"
                  />
                  {/* Map Pin Overlay */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="text-4xl">📍</div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-2 rounded-lg text-sm">
                    123 College Street, Delhi, India
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900/50 to-black/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Find answers to common questions about our services
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[1, 2, 3, 4, 5].map((item) => (
              <motion.div
                key={item}
                className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: item * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold mb-3 text-white">How can I book an artist for my event?</h3>
                <p className="text-gray-400">
                  You can book an artist by visiting our Services page, selecting the Artist & Production section, and filling out the booking form. Our team will contact you within 24 hours to discuss your requirements and finalize the booking.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black z-0"></div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Let's collaborate to make your event or project a success
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="#"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get a Free Quote
              </motion.a>
              <motion.a
                href="/services"
                className="bg-gray-900/50 border-2 border-cyan-500 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:bg-cyan-500/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Services
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact