import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Send, MapPin, Clock, DollarSign, Star, Briefcase, Users,
  Award, BookOpen, TrendingUp, ChevronRight, ArrowRight, Calendar,
  Building, Wifi, Monitor
} from 'lucide-react';

const Internships = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Engineering students internships data
  const engineeringInternships = [
    {
      id: 'frontend',
      title: 'Frontend Development Internship',
      description: 'Build responsive, visually stunning web interfaces using React, TypeScript, and cutting-edge CSS frameworks.',
      duration: '3 Months',
      stipend: '₹15,000 - ₹25,000/month',
      image: 'https://picsum.photos/seed/frontend/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
      type: 'On-site',
      locations: ['Bangalore', 'Mumbai', 'Delhi'],
      openings: 5
    },
    {
      id: 'backend',
      title: 'Backend Development Internship',
      description: 'Develop robust server-side applications and APIs using Node.js, Express, and modern database technologies.',
      duration: '3 Months',
      stipend: '₹18,000 - ₹30,000/month',
      image: 'https://picsum.photos/seed/backend/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
      type: 'Hybrid',
      locations: ['Bangalore', 'Remote'],
      openings: 3
    },
    {
      id: 'mobile',
      title: 'Mobile App Development Internship',
      description: 'Create cross-platform mobile applications using React Native and Flutter for seamless user experiences.',
      duration: '3 Months',
      stipend: '₹20,000 - ₹35,000/month',
      image: 'https://picsum.photos/seed/mobile/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['React Native', 'Flutter', 'Firebase', 'Redux'],
      type: 'Remote',
      locations: ['Remote'],
      openings: 4
    },
    {
      id: 'data',
      title: 'Data Science & Analytics Internship',
      description: 'Analyze user behavior and event data to drive decision-making using Python, R, and machine learning.',
      duration: '3 Months',
      stipend: '₹18,000 - ₹30,000/month',
      image: 'https://picsum.photos/seed/data/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['Python', 'TensorFlow', 'SQL', 'Tableau'],
      type: 'On-site',
      locations: ['Bangalore', 'Pune'],
      openings: 2
    }
  ];

  // DU students internships data
  const duInternships = [
    {
      id: 'marketing',
      title: 'Digital Marketing Internship',
      description: 'Plan and execute digital marketing campaigns across social media, SEO, and content platforms.',
      duration: '2 Months',
      stipend: '₹10,000 - ₹15,000/month',
      image: 'https://picsum.photos/seed/marketing/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['Social Media', 'SEO', 'Content Strategy', 'Analytics'],
      type: 'Hybrid',
      locations: ['Delhi', 'Remote'],
      openings: 6
    },
    {
      id: 'content',
      title: 'Content Creation Internship',
      description: 'Create engaging content for social media, blogs, and event promotions to build brand awareness.',
      duration: '2 Months',
      stipend: '₹12,000 - ₹18,000/month',
      image: 'https://picsum.photos/seed/content/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['Copywriting', 'Graphic Design', 'Video Editing', 'SEO'],
      type: 'Remote',
      locations: ['Remote'],
      openings: 4
    },
    {
      id: 'event',
      title: 'Event Management Internship',
      description: 'Assist in organizing and managing college events, from planning to execution and post-event analysis.',
      duration: '2 Months',
      stipend: '₹10,000 - ₹15,000/month',
      image: 'https://picsum.photos/seed/event/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['Event Planning', 'Logistics', 'Team Coordination', 'Budgeting'],
      type: 'On-site',
      locations: ['Delhi', 'Mumbai', 'Bangalore'],
      openings: 8
    },
    {
      id: 'hr',
      title: 'Human Resources Internship',
      description: 'Support recruitment processes, onboarding, and team engagement activities to build a strong culture.',
      duration: '2 Months',
      stipend: '₹8,000 - ₹12,000/month',
      image: 'https://picsum.photos/seed/hr/600/400',
      formLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform',
      skills: ['Recruitment', 'Onboarding', 'HR Policies', 'Employee Engagement'],
      type: 'Hybrid',
      locations: ['Bangalore', 'Remote'],
      openings: 3
    }
  ];

  // Benefits of interning with us
  const benefits = [
    { icon: '🎓', title: 'Hands-on Experience', description: 'Apply classroom knowledge to real-world projects' },
    { icon: '💼', title: 'Professional Growth', description: 'Develop skills that matter in the industry' },
    { icon: '🤝', title: 'Networking', description: 'Connect with professionals and like-minded peers' },
    { icon: '📈', title: 'Career Opportunities', description: 'Potential for full-time roles based on performance' },
    { icon: '🏆', title: 'Certification', description: 'Receive a certificate upon successful completion' },
    { icon: '💡', title: 'Mentorship', description: 'Learn from experienced professionals in the field' }
  ];

  // Testimonials
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Frontend Development Intern',
      content: 'My internship at SLD Venture was transformative. I got to work on real projects and my skills improved significantly.',
      image: 'https://picsum.photos/seed/priya/100/100'
    },
    {
      name: 'Rohan Singh',
      role: 'Digital Marketing Intern',
      content: 'The exposure to different aspects of digital marketing was incredible. I learned so much in just two months.',
      image: 'https://picsum.photos/seed/rohan/100/100'
    },
    {
      name: 'Aisha Khan',
      role: 'Event Management Intern',
      content: 'Organizing college events was challenging but rewarding. The team was supportive and I gained valuable experience.',
      image: 'https://picsum.photos/seed/aisha/100/100'
    }
  ];

  // Stats
  const stats = [
    { value: '500+', label: 'Interns Placed' },
    { value: '95%', label: 'Satisfaction Rate' },
    { value: '80%', label: 'Conversion to Full-time' },
    { value: '50+', label: 'Partner Companies' }
  ];

  // Circuit Background Component
  const CircuitBackground = () => {
    return (
      <div className="absolute inset-0 overflow-hidden">
        {/* Circuit lines */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          {/* Horizontal lines */}
          {[...Array(8)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={i * 100}
              x2="1200"
              y2={i * 100}
              stroke="rgba(0, 255, 255, 0.1)"
              strokeWidth="1"
            />
          ))}

          {/* Vertical lines */}
          {[...Array(12)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * 100}
              y1="0"
              x2={i * 100}
              y2="800"
              stroke="rgba(0, 255, 255, 0.1)"
              strokeWidth="1"
            />
          ))}

          {/* Diagonal lines */}
          {[...Array(15)].map((_, i) => {
            const x1 = Math.random() * 1200;
            const y1 = Math.random() * 800;
            const length = 100 + Math.random() * 200;
            const angle = Math.random() * Math.PI * 2;
            const x2 = x1 + Math.cos(angle) * length;
            const y2 = y1 + Math.sin(angle) * length;

            return (
              <line
                key={`d-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(138, 43, 226, 0.1)"
                strokeWidth="1"
              />
            );
          })}

          {/* Circuit nodes */}
          {[...Array(30)].map((_, i) => (
            <circle
              key={`c-${i}`}
              cx={Math.random() * 1200}
              cy={Math.random() * 800}
              r="3"
              fill="rgba(0, 255, 255, 0.3)"
            />
          ))}
        </svg>

        {/* Animated particles */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cyan-500"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: `0 0 ${Math.random() * 10 + 2}px rgba(0, 255, 255, 0.7)`
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen relative text-white overflow-hidden">
      {/* Unique Circuit Board Background */}
      <div className="absolute inset-0 -z-20 bg-black">
        <CircuitBackground />

        {/* Glowing orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, 0.1) 0%, transparent 70%)`,
              filter: "blur(40px)"
            }}
            animate={{
              scale: [1, Math.random() * 1.5 + 0.5, 1]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}
      </div>

      {/* HERO SECTION - FUTURISTIC DESIGN */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated Grid Overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Circuit Badge */}
              <motion.div
                className="inline-flex items-center px-4 py-2 mb-6 bg-cyan-900/30 border border-cyan-500/30 rounded-full backdrop-blur-sm"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex space-x-1 mr-3">
                  <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                </div>
                <span className="text-cyan-400 font-medium">SUMMER 2024 INTERNSHIPS OPEN</span>
              </motion.div>

              {/* Main Heading with Circuit Effect */}
              <div className="mb-8 relative">
                <motion.h1
                  className="text-5xl md:text-6xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="block text-white">Launch Your</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mt-2">
                    Career Trajectory
                  </span>
                </motion.h1>

                {/* Circuit lines animation */}
                <motion.div
                  className="absolute -top-4 -right-4 w-24 h-24"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 0.5, rotate: 0 }}
                  transition={{ delay: 0.5, duration: 1.5 }}
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M20,50 L50,20 L80,50 L50,80 Z" fill="none" stroke="rgba(0, 255, 255, 0.3)" strokeWidth="1" />
                    <circle cx="20" cy="50" r="3" fill="rgba(0, 255, 255, 0.5)" />
                    <circle cx="50" cy="20" r="3" fill="rgba(138, 43, 226, 0.5)" />
                    <circle cx="80" cy="50" r="3" fill="rgba(0, 255, 255, 0.5)" />
                    <circle cx="50" cy="80" r="3" fill="rgba(138, 43, 226, 0.5)" />
                  </svg>
                </motion.div>
              </div>

              <motion.p
                className="text-xl text-gray-300 mb-10 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Gain <span className="text-cyan-400 font-semibold">hands-on experience</span>, learn from industry experts, and build your professional network with our comprehensive internship program.
              </motion.p>

              {/* Circuit Button Group */}
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.a
                  href="#internships"
                  className="relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold overflow-hidden group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Circuit pattern overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 100 40">
                      <line x1="0" y1="20" x2="100" y2="20" stroke="white" strokeWidth="0.5" />
                      <line x1="20" y1="0" x2="20" y2="40" stroke="white" strokeWidth="0.5" />
                      <line x1="40" y1="0" x2="40" y2="40" stroke="white" strokeWidth="0.5" />
                      <line x1="60" y1="0" x2="60" y2="40" stroke="white" strokeWidth="0.5" />
                      <line x1="80" y1="0" x2="80" y2="40" stroke="white" strokeWidth="0.5" />
                    </svg>
                  </div>
                  <span className="relative z-10">Explore Internships</span>
                </motion.a>

                <motion.a
                  href="#testimonials"
                  className="relative px-8 py-4 rounded-xl bg-gray-800/50 border border-gray-700/50 text-white font-semibold backdrop-blur-sm group"
                  whileHover={{
                    scale: 1.05,
                    borderColor: "#22d3ee",
                    backgroundColor: "rgba(8, 47, 73, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Circuit pattern overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 100 40">
                      <line x1="0" y1="20" x2="100" y2="20" stroke="white" strokeWidth="0.5" />
                      <line x1="20" y1="0" x2="20" y2="40" stroke="white" strokeWidth="0.5" />
                      <line x1="40" y1="0" x2="40" y2="40" stroke="white" strokeWidth="0.5" />
                      <line x1="60" y1="0" x2="60" y2="40" stroke="white" strokeWidth="0.5" />
                      <line x1="80" y1="0" x2="80" y2="40" stroke="white" strokeWidth="0.5" />
                    </svg>
                  </div>
                  <span className="relative z-10">Hear From Interns</span>
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right Column - Circuit Visual */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Central Circuit Board */}
              <motion.div
                className="relative w-80 h-80 mx-auto"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              >
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  {/* Outer circle */}
                  <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(0, 255, 255, 0.3)" strokeWidth="1" />

                  {/* Inner circle */}
                  <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(138, 43, 226, 0.3)" strokeWidth="1" />

                  {/* Center circle */}
                  <circle cx="100" cy="100" r="30" fill="none" stroke="rgba(0, 255, 255, 0.3)" strokeWidth="1" />

                  {/* Circuit paths */}
                  {[...Array(8)].map((_, i) => {
                    const angle = (i / 8) * Math.PI * 2;
                    const x1 = 100 + Math.cos(angle) * 30;
                    const y1 = 100 + Math.sin(angle) * 30;
                    const x2 = 100 + Math.cos(angle) * 90;
                    const y2 = 100 + Math.sin(angle) * 90;

                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(0, 255, 255, 0.3)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Circuit nodes */}
                  {[...Array(8)].map((_, i) => {
                    const angle = (i / 8) * Math.PI * 2;
                    const x = 100 + Math.cos(angle) * 90;
                    const y = 100 + Math.sin(angle) * 90;

                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="4"
                        fill={i % 2 === 0 ? "rgba(0, 255, 255, 0.7)" : "rgba(138, 43, 226, 0.7)"}
                      />
                    );
                  })}

                  {/* Center node */}
                  <circle cx="100" cy="100" r="6" fill="rgba(0, 255, 255, 0.7)" />
                </svg>

                {/* Floating icons */}
                <motion.div
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                >
                  <div className="text-4xl">🚀</div>
                </motion.div>

                <motion.div
                  className="absolute bottom-0 left-0 transform translate-x-1/2 translate-y-1/2"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                >
                  <div className="text-4xl">💼</div>
                </motion.div>

                <motion.div
                  className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
                >
                  <div className="text-4xl">🎓</div>
                </motion.div>

                <motion.div
                  className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2"
                  animate={{ x: [0, -10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, repeatType: "reverse" }}
                >
                  <div className="text-4xl">📈</div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Circuit Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="flex flex-col items-center">
            <div className="w-8 h-12 rounded-full border-2 border-cyan-500/50 flex justify-center p-1">
              <motion.div
                className="w-2 h-2 bg-cyan-500 rounded-full"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
            <div className="mt-2 text-xs text-cyan-400">SCROLL</div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section - CIRCUIT DESIGN */}
      <section className="py-20 relative" id="stats">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/10 to-purple-900/10 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-6 rounded-xl bg-black/30 backdrop-blur-sm border border-cyan-800/50 relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, borderColor: "#22d3ee" }}
              >
                {/* Circuit pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="50" y1="0" x2="50" y2="100" stroke="white" strokeWidth="0.5" />
                  </svg>
                </div>

                <motion.div
                  className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {stat.value}
                </motion.div>
                <motion.div
                  className="text-gray-300 mt-2 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                >
                  {stat.label}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Tabs - CIRCUIT BOARD DESIGN */}
      <section className="py-20 relative" id="internships">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 to-blue-900/10 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Available Internships
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our diverse internship opportunities tailored for different skill sets and career paths
            </p>
          </motion.div>

          <Tabs defaultValue="engineering" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-gray-800/50 backdrop-blur-sm p-1 rounded-xl border border-gray-700/50 relative overflow-hidden">
                {/* Circuit pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" viewBox="0 0 400 50">
                    <line x1="0" y1="25" x2="400" y2="25" stroke="white" strokeWidth="0.5" />
                    <line x1="100" y1="0" x2="100" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="200" y1="0" x2="200" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="300" y1="0" x2="300" y2="50" stroke="white" strokeWidth="0.5" />
                  </svg>
                </div>

                <TabsTrigger
                  value="engineering"
                  className="rounded-xl px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 relative z-10"
                >
                  Engineering Students
                </TabsTrigger>
                <TabsTrigger
                  value="du"
                  className="rounded-xl px-6 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all duration-300 relative z-10"
                >
                  DU Students
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Engineering Students Tab - CIRCUIT CARD DESIGN */}
            <TabsContent value="engineering" className="focus-visible:outline-none focus-visible:ring-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {engineeringInternships.map((internship, index) => (
                  <motion.div
                    key={internship.id}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    whileHover={{ y: -15 }}
                    className="group relative"
                  >
                    {/* Circuit Card */}
                    <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 h-full flex flex-col relative">
                      {/* Circuit pattern overlay */}
                      <div className="absolute inset-0 opacity-5">
                        <svg className="w-full h-full" viewBox="0 0 400 600">
                          <line x1="0" y1="100" x2="400" y2="100" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="300" x2="400" y2="300" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="400" x2="400" y2="400" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="500" x2="400" y2="500" stroke="white" strokeWidth="0.5" />

                          <line x1="100" y1="0" x2="100" y2="600" stroke="white" strokeWidth="0.5" />
                          <line x1="200" y1="0" x2="200" y2="600" stroke="white" strokeWidth="0.5" />
                          <line x1="300" y1="0" x2="300" y2="600" stroke="white" strokeWidth="0.5" />
                        </svg>
                      </div>

                      {/* Image with overlay */}
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={internship.image}
                          alt={internship.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                        {/* Circuit corner decoration */}
                        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-cyan-500/50 transform rotate-0"></div>
                          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-500/30 transform rotate-0"></div>
                        </div>

                        {/* Duration badge */}
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                          <Clock size={14} className="mr-1" />
                          {internship.duration}
                        </div>

                        {/* Type badge */}
                        <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center">
                          {internship.type === 'On-site' ? (
                            <>
                              <Building size={14} className="mr-1" />
                              On-site
                            </>
                          ) : internship.type === 'Remote' ? (
                            <>
                              <Wifi size={14} className="mr-1" />
                              Remote
                            </>
                          ) : (
                            <>
                              <Monitor size={14} className="mr-1" />
                              Hybrid
                            </>
                          )}
                        </div>

                        {/* Openings badge */}
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                          <Star size={14} className="mr-1" />
                          {internship.openings} Openings
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-2xl font-bold mb-3 text-white">{internship.title}</h3>
                        <p className="text-gray-400 mb-6 flex-1">{internship.description}</p>

                        {/* Skills */}
                        <div className="mb-6">
                          <h4 className="text-sm font-medium text-gray-300 mb-3">Key Skills:</h4>
                          <div className="flex flex-wrap gap-2">
                            {internship.skills.map((skill, idx) => (
                              <span key={idx} className="px-3 py-1.5 bg-gray-700/50 rounded-full text-xs text-cyan-400 border border-cyan-500/30">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Locations */}
                        <div className="mb-6">
                          <h4 className="text-sm font-medium text-gray-300 mb-3">Locations:</h4>
                          <div className="flex flex-wrap gap-2">
                            {internship.locations.map((location, idx) => (
                              <span key={idx} className="px-3 py-1.5 bg-gray-700/50 rounded-full text-xs text-blue-400 border border-blue-500/30">
                                {location}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Stipend */}
                        <div className="flex items-center justify-between mb-6 p-4 bg-gray-800/50 rounded-xl">
                          <div className="flex items-center text-cyan-400">
                            <DollarSign size={18} className="mr-2" />
                            <span className="font-medium">{internship.stipend}</span>
                          </div>
                          <div className="text-sm text-gray-400">
                            Monthly Stipend
                          </div>
                        </div>

                        {/* CTA */}
                        <a
                          href={internship.formLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex items-center justify-center bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 w-full group relative overflow-hidden"
                        >
                          {/* Circuit pattern overlay */}
                          <div className="absolute inset-0 opacity-20">
                            <svg className="w-full h-full" viewBox="0 0 300 50">
                              <line x1="0" y1="25" x2="300" y2="25" stroke="white" strokeWidth="0.5" />
                              <line x1="75" y1="0" x2="75" y2="50" stroke="white" strokeWidth="0.5" />
                              <line x1="150" y1="0" x2="150" y2="50" stroke="white" strokeWidth="0.5" />
                              <line x1="225" y1="0" x2="225" y2="50" stroke="white" strokeWidth="0.5" />
                            </svg>
                          </div>
                          <span className="relative z-10">Apply Now</span>
                          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    </div>

                    {/* Circuit corner decoration */}
                    <div className="absolute -bottom-2 -right-2 w-16 h-16 overflow-hidden">
                      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-500/50 transform rotate-0"></div>
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-500/30 transform rotate-0"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* DU Students Tab - CIRCUIT CARD DESIGN */}
            <TabsContent value="du" className="focus-visible:outline-none focus-visible:ring-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {duInternships.map((internship, index) => (
                  <motion.div
                    key={internship.id}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    whileHover={{ y: -15 }}
                    className="group relative"
                  >
                    {/* Circuit Card */}
                    <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 h-full flex flex-col relative">
                      {/* Circuit pattern overlay */}
                      <div className="absolute inset-0 opacity-5">
                        <svg className="w-full h-full" viewBox="0 0 400 600">
                          <line x1="0" y1="100" x2="400" y2="100" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="300" x2="400" y2="300" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="400" x2="400" y2="400" stroke="white" strokeWidth="0.5" />
                          <line x1="0" y1="500" x2="400" y2="500" stroke="white" strokeWidth="0.5" />

                          <line x1="100" y1="0" x2="100" y2="600" stroke="white" strokeWidth="0.5" />
                          <line x1="200" y1="0" x2="200" y2="600" stroke="white" strokeWidth="0.5" />
                          <line x1="300" y1="0" x2="300" y2="600" stroke="white" strokeWidth="0.5" />
                        </svg>
                      </div>

                      {/* Image with overlay */}
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={internship.image}
                          alt={internship.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                        {/* Circuit corner decoration */}
                        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-purple-500/50 transform rotate-0"></div>
                          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-purple-500/30 transform rotate-0"></div>
                        </div>

                        {/* Duration badge */}
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                          <Clock size={14} className="mr-1" />
                          {internship.duration}
                        </div>

                        {/* Type badge */}
                        <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center">
                          {internship.type === 'On-site' ? (
                            <>
                              <Building size={14} className="mr-1" />
                              On-site
                            </>
                          ) : internship.type === 'Remote' ? (
                            <>
                              <Wifi size={14} className="mr-1" />
                              Remote
                            </>
                          ) : (
                            <>
                              <Monitor size={14} className="mr-1" />
                              Hybrid
                            </>
                          )}
                        </div>

                        {/* Openings badge */}
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                          <Star size={14} className="mr-1" />
                          {internship.openings} Openings
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-2xl font-bold mb-3 text-white">{internship.title}</h3>
                        <p className="text-gray-400 mb-6 flex-1">{internship.description}</p>

                        {/* Skills */}
                        <div className="mb-6">
                          <h4 className="text-sm font-medium text-gray-300 mb-3">Key Skills:</h4>
                          <div className="flex flex-wrap gap-2">
                            {internship.skills.map((skill, idx) => (
                              <span key={idx} className="px-3 py-1.5 bg-gray-700/50 rounded-full text-xs text-purple-400 border border-purple-500/30">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Locations */}
                        <div className="mb-6">
                          <h4 className="text-sm font-medium text-gray-300 mb-3">Locations:</h4>
                          <div className="flex flex-wrap gap-2">
                            {internship.locations.map((location, idx) => (
                              <span key={idx} className="px-3 py-1.5 bg-gray-700/50 rounded-full text-xs text-purple-400 border border-purple-500/30">
                                {location}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Stipend */}
                        <div className="flex items-center justify-between mb-6 p-4 bg-gray-800/50 rounded-xl">
                          <div className="flex items-center text-purple-400">
                            <DollarSign size={18} className="mr-2" />
                            <span className="font-medium">{internship.stipend}</span>
                          </div>
                          <div className="text-sm text-gray-400">
                            Monthly Stipend
                          </div>
                        </div>

                        {/* CTA */}
                        <a
                          href={internship.formLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 w-full group relative overflow-hidden"
                        >
                          {/* Circuit pattern overlay */}
                          <div className="absolute inset-0 opacity-20">
                            <svg className="w-full h-full" viewBox="0 0 300 50">
                              <line x1="0" y1="25" x2="300" y2="25" stroke="white" strokeWidth="0.5" />
                              <line x1="75" y1="0" x2="75" y2="50" stroke="white" strokeWidth="0.5" />
                              <line x1="150" y1="0" x2="150" y2="50" stroke="white" strokeWidth="0.5" />
                              <line x1="225" y1="0" x2="225" y2="50" stroke="white" strokeWidth="0.5" />
                            </svg>
                          </div>
                          <span className="relative z-10">Apply Now</span>
                          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    </div>

                    {/* Circuit corner decoration */}
                    <div className="absolute -bottom-2 -right-2 w-16 h-16 overflow-hidden">
                      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-purple-500/50 transform rotate-0"></div>
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500/30 transform rotate-0"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Benefits Section - CIRCUIT NODES */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-pink-900/10 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Why Intern With Us
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We provide more than just an internship – we offer a platform for growth and development
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                {/* Circuit pattern overlay */}
                <div className="absolute inset-0 opacity-5">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="0.5" />
                    <line x1="50" y1="10" x2="50" y2="25" stroke="white" strokeWidth="0.5" />
                    <line x1="50" y1="75" x2="50" y2="90" stroke="white" strokeWidth="0.5" />
                    <line x1="10" y1="50" x2="25" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="75" y1="50" x2="90" y2="50" stroke="white" strokeWidth="0.5" />
                  </svg>
                </div>

                <div className="text-5xl mb-6 relative z-10">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-white relative z-10">{benefit.title}</h3>
                <p className="text-gray-400 relative z-10">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - CIRCUIT CONNECTIONS */}
      <section className="py-20 relative" id="testimonials">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 to-blue-900/10 backdrop-blur-sm -z-10"></div>
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Success Stories
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Hear from our previous interns about their experience with SLD Venture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                {/* Circuit pattern overlay */}
                <div className="absolute inset-0 opacity-5">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="0.5" />
                    <line x1="50" y1="10" x2="50" y2="25" stroke="white" strokeWidth="0.5" />
                    <line x1="50" y1="75" x2="50" y2="90" stroke="white" strokeWidth="0.5" />
                    <line x1="10" y1="50" x2="25" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="75" y1="50" x2="90" y2="50" stroke="white" strokeWidth="0.5" />
                  </svg>
                </div>

                <div className="flex items-center mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-cyan-500/30">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                    <p className="text-cyan-400">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic relative z-10">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - CIRCUIT WAVE */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 backdrop-blur-sm -z-10"></div>

        {/* Circuit Wave Background */}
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
          {[...Array(15)].map((_, i) => (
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

        <div className="container mx-auto px-4 z-10 text-center relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Ready to Launch Your Career?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Apply now and take the first step towards a successful career
            </p>
            <motion.div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdI35D83XmDZ6vY0XgWjJ0cZ3oP9FdWx8yN7Qj9K5X1rQjw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-medium text-lg overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Circuit pattern overlay */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 300 50">
                    <line x1="0" y1="25" x2="300" y2="25" stroke="white" strokeWidth="0.5" />
                    <line x1="75" y1="0" x2="75" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="150" y1="0" x2="150" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="225" y1="0" x2="225" y2="50" stroke="white" strokeWidth="0.5" />
                  </svg>
                </div>
                <span className="relative z-10">Apply for Internships</span>
              </motion.a>

              <motion.a
                href="#internships"
                className="relative inline-block px-8 py-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:border-cyan-500/50 text-white font-medium text-lg overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Circuit pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" viewBox="0 0 300 50">
                    <line x1="0" y1="25" x2="300" y2="25" stroke="white" strokeWidth="0.5" />
                    <line x1="75" y1="0" x2="75" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="150" y1="0" x2="150" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="225" y1="0" x2="225" y2="50" stroke="white" strokeWidth="0.5" />
                  </svg>
                </div>
                <span className="relative z-10">Learn More</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Internships