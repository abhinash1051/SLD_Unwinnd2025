import React, { useState } from 'react'

// Context for Tabs component
const TabsContext = React.createContext()

export const Tabs = ({ defaultValue, children, className, ...props }) => {
  const [value, setValue] = useState(defaultValue)

  const contextValue = {
    value,
    setValue
  }

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={`w-full ${className}`} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  )
}

export const TabsList = ({ children, className, ...props }) => {
  return (
    <div className={`flex p-1 bg-gray-800 rounded-full ${className}`} {...props}>
      {children}
    </div>
  )
}

export const TabsTrigger = ({ value, children, className, ...props }) => {
  const { value: activeValue, setValue } = React.useContext(TabsContext)
  const isActive = value === activeValue

  return (
    <button
      className={`px-4 py-2 rounded-full transition-all duration-300 ${isActive ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'} ${className}`}
      onClick={() => setValue(value)}
      {...props}
    >
      {children}
    </button>
  )
}

export const TabsContent = ({ value, children, className, ...props }) => {
  const { value: activeValue } = React.useContext(TabsContext)
  const isActive = value === activeValue

  if (!isActive) return null

  return (
    <div className={`mt-6 ${className}`} {...props}>
      {children}
    </div>
  )
}

const tabsExports = {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent
}

export default tabsExports