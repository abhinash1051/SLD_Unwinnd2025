import React from 'react'

const Textarea = ({ className, ...props }) => {
  return (
    <textarea
      className={`w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 ${className}`}
      {...props}
    />
  )
}

export default Textarea