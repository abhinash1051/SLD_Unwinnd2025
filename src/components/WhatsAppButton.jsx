import React from 'react'
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

const WhatsAppButton = () => {
  // WhatsApp link with a placeholder phone number
  const whatsappLink = 'https://wa.me/911234567890'

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg z-40"
      whileHover={{ scale: 1.1, boxShadow: '0 10px 25px rgba(34, 197, 94, 0.5)' }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <Phone size={24} />
    </motion.a>
  )
}

export default WhatsAppButton