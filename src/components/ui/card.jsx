import React from 'react'

export const Card = ({ children, className, ...props }) => {
  return (
    <div
      className={`bg-gray-900 border border-gray-800 rounded-xl shadow-lg ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardContent = ({ children, className, ...props }) => {
  return (
    <div
      className={`p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardDescription = ({ children, className, ...props }) => {
  return (
    <p
      className={`text-gray-400 text-sm ${className}`}
      {...props}
    >
      {children}
    </p>
  )
}

export const CardFooter = ({ children, className, ...props }) => {
  return (
    <div
      className={`p-6 pt-0 flex items-center justify-between ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardHeader = ({ children, className, ...props }) => {
  return (
    <div
      className={`p-6 pb-0 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardTitle = ({ children, className, ...props }) => {
  return (
    <h3
      className={`text-xl font-bold text-white ${className}`}
      {...props}
    >
      {children}
    </h3>
  )
}

const cardExports = {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
}

export default cardExports