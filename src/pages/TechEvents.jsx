import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Clock,
  ChevronRight,
  Mail,
  ExternalLink,
  Users,
  Trophy,
  Code,
  Lightbulb,
  Filter,
  Search,
  Zap,
  Star,
  Award,
  Flame,
  Target
} from 'lucide-react';

const TechEvents = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Animation variants
  const glitchIn = {
    hidden: { opacity: 0, y: 30, skewY: 2 },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cyberContainer = {
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const pulseGlow = {
    scale: [1, 1.05, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const floatAnimation = {
    y: [-10, 10],
    transition: {
      duration: 6,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };

  // Simulate API call to fetch events
  useEffect(() => {
    const mockEvents = [
      {
        id: 1,
        title: "National Hackathon 2024",
        date: "Oct 15-17, 2024",
        time: "9:00 AM - 6:00 PM",
        location: "IIT Delhi, New Delhi",
        description: "A 3-day hackathon focused on solving real-world problems using emerging technologies. Win prizes worth ₹5,00,000!",
        imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
        category: "hackathon",
        mode: "offline",
        registrationFee: "₹500",
        prizePool: "₹5,00,000",
        teamSize: "2-4 members",
        lastDate: "Oct 10, 2024",
        website: "https://hackathon.iitd.ac.in",
        applyLink: "https://hackathon.iitd.ac.in/register"
      },
      {
        id: 2,
        title: "Tech Innovation Summit",
        date: "Nov 10, 2024",
        time: "10:00 AM - 5:00 PM",
        location: "NSIT, New Delhi",
        description: "A one-day summit featuring industry leaders discussing the future of technology. Network with professionals and explore career opportunities.",
        imageUrl: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f",
        category: "conference",
        mode: "offline",
        registrationFee: "Free",
        prizePool: "Goodies and Certificates",
        teamSize: "Individual",
        lastDate: "Nov 8, 2024",
        website: "https://techsummit.nsit.ac.in",
        applyLink: "https://techsummit.nsit.ac.in/register"
      },
      {
        id: 3,
        title: "AI & Machine Learning Competition",
        date: "Dec 5-8, 2024",
        time: "9:00 AM - 8:00 PM",
        location: "Online",
        description: "Compete with top data scientists to build innovative AI solutions. Showcase your skills to leading tech companies.",
        imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
        category: "competition",
        mode: "online",
        registrationFee: "₹300",
        prizePool: "₹3,00,000",
        teamSize: "1-3 members",
        lastDate: "Dec 1, 2024",
        website: "https://aimlcomp.tech",
        applyLink: "https://aimlcomp.tech/register"
      },
      {
        id: 4,
        title: "Blockchain Workshop",
        date: "Oct 28, 2024",
        time: "2:00 PM - 6:00 PM",
        location: "DTU, New Delhi",
        description: "Learn the fundamentals of blockchain technology and smart contract development. Hands-on workshop with industry experts.",
        imageUrl: "https://images.unsplash.com/photo-1633412802994-98c0053570ca",
        category: "workshop",
        mode: "offline",
        registrationFee: "₹200",
        prizePool: "Certificates",
        teamSize: "Individual",
        lastDate: "Oct 25, 2024",
        website: "https://blockchain.dtu.ac.in",
        applyLink: "https://blockchain.dtu.ac.in/register"
      },
      {
        id: 5,
        title: "Web Development Bootcamp",
        date: "Nov 20-25, 2024",
        time: "10:00 AM - 4:00 PM",
        location: "Online",
        description: "Master modern web development in this intensive 6-day bootcamp. Build real projects and get certified.",
        imageUrl: "https://images.unsplash.com/photo-1547658719-ce2b89f1cc7b",
        category: "workshop",
        mode: "online",
        registrationFee: "₹800",
        prizePool: "Certificate and Job Assistance",
        teamSize: "Individual",
        lastDate: "Nov 18, 2024",
        website: "https://webbootcamp.tech",
        applyLink: "https://webbootcamp.tech/register"
      },
      {
        id: 6,
        title: "CodeFest 2024",
        date: "Dec 15-17, 2024",
        time: "9:00 AM - 9:00 PM",
        location: "IIIT Delhi, New Delhi",
        description: "Annual coding competition with multiple tracks including competitive programming, web development, and machine learning.",
        imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14eb814",
        category: "competition",
        mode: "offline",
        registrationFee: "₹400",
        prizePool: "₹10,00,000",
        teamSize: "1-3 members",
        lastDate: "Dec 10, 2024",
        website: "https://codefest.iiitd.ac.in",
        applyLink: "https://codefest.iiitd.ac.in/register"
      }
    ];

    setTimeout(() => {
      setEvents(mockEvents);
      setFilteredEvents(mockEvents);
      setLoading(false);
    }, 800);
  }, []);

  // Filter events based on category and search term
  useEffect(() => {
    let result = events;

    if (activeFilter !== 'all') {
      result = result.filter(event => event.category === activeFilter);
    }

    if (searchTerm) {
      result = result.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredEvents(result);
  }, [activeFilter, searchTerm, events]);

  // Get unique categories
  const categories = ['all', ...new Set(events.map(event => event.category))];

  // Category icons
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'hackathon': return <Code className="w-5 h-5" />;
      case 'conference': return <Users className="w-5 h-5" />;
      case 'competition': return <Trophy className="w-5 h-5" />;
      case 'workshop': return <Lightbulb className="w-5 h-5" />;
      default: return <Calendar className="w-5 h-5" />;
    }
  };

  // Get category color
  const getCategoryColor = (category) => {
    switch (category) {
      case 'hackathon': return 'from-cyan-500 to-blue-600';
      case 'conference': return 'from-purple-500 to-indigo-600';
      case 'competition': return 'from-red-500 to-orange-600';
      case 'workshop': return 'from-green-500 to-emerald-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  // Glitch Text Effect
  const GlitchText = ({ children, className = "" }) => (
    <motion.span
      className={`relative inline-block ${className}`}
      animate={{
        textShadow: [
          "0 0 0px rgba(0, 255, 255, 0)",
          "0 0 10px rgba(0, 255, 255, 0.8)",
          "0 0 0px rgba(0, 255, 255, 0)"
        ]
      }}
      transition={{
        duration: 4,
        repeat: Infinity
      }}
    >
      {children}
      <motion.span
        className="absolute inset-0 text-cyan-400 opacity-70"
        animate={{
          x: [0, -2, 2, 0],
          y: [0, -2, 2, 0]
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatDelay: 5
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );

  // Cyber Grid Background
  const CyberGrid = () => {
    return (
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
    );
  };

  // Cyber Particles
  const CyberParticles = () => {
    return (
      <div className="absolute inset-0 -z-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 4 === 0
                ? 'rgba(0, 255, 255, 0.8)'
                : i % 4 === 1
                  ? 'rgba(255, 0, 255, 0.8)'
                  : i % 4 === 2
                    ? 'rgba(255, 255, 0, 0.8)'
                    : 'rgba(0, 255, 0, 0.8)',
              boxShadow: `0 0 ${Math.random() * 10 + 5}px ${i % 4 === 0
                ? 'rgba(0, 255, 255, 0.5)'
                : i % 4 === 1
                  ? 'rgba(255, 0, 255, 0.5)'
                  : i % 4 === 2
                    ? 'rgba(255, 255, 0, 0.5)'
                    : 'rgba(0, 255, 0, 0.5)'}`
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
    );
  };

  // Cyber Lines
  const CyberLines = () => {
    return (
      <div className="absolute inset-0 -z-10">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-0.5"
            style={{
              width: `${Math.random() * 50 + 10}%`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0
                ? 'rgba(0, 255, 255, 0.3)'
                : i % 3 === 1
                  ? 'rgba(255, 0, 255, 0.3)'
                  : 'rgba(255, 255, 0, 0.3)',
            }}
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 0.7, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              repeatDelay: Math.random() * 5 + 2
            }}
          />
        ))}
      </div>
    );
  };

  // Event Card Component
  const EventCard = ({ event }) => {
    return (
      <motion.div
        className="relative bg-black/40 backdrop-blur-sm rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300"
        variants={glitchIn}
        whileHover={{
          y: -15,
          boxShadow: '0 15px 30px rgba(0, 255, 255, 0.2)',
          borderColor: 'rgba(0, 255, 255, 0.5)'
        }}
        onHoverStart={() => setHoveredCard(event.id)}
        onHoverEnd={() => setHoveredCard(null)}
      >
        {/* Card Accent */}
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${getCategoryColor(event.category)}`}></div>

        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-500/50"></div>
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-500/50"></div>
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-500/50"></div>
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-500/50"></div>

        {/* Glitch Effect on Hover */}
        <AnimatePresence>
          {hoveredCard === event.id && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>

        <div className="relative h-48 overflow-hidden">
          <img
            src={`${event.imageUrl}?auto=format&fit=crop&w=600&h=400&q=80`}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

          {/* Category Badge */}
          <div className="absolute top-4 right-4">
            <motion.span
              className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getCategoryColor(event.category)} text-white flex items-center`}
              animate={pulseGlow}
            >
              {getCategoryIcon(event.category)}
              <span className="ml-1">{event.category.charAt(0).toUpperCase() + event.category.slice(1)}</span>
            </motion.span>
          </div>

          {/* Date Badge */}
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-md flex items-center">
            <Calendar className="h-4 w-4 mr-1 text-cyan-400" />
            <span className="text-sm text-cyan-400">{event.date}</span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-white flex items-center">
            <Zap className="h-4 w-4 mr-2 text-cyan-400" />
            {event.title}
          </h3>

          <div className="flex items-center text-gray-400 mb-2">
            <MapPin className="h-4 w-4 mr-1 text-purple-400" />
            <span className="text-sm">{event.location}</span>
          </div>

          <div className="flex items-center text-gray-400 mb-4">
            <Clock className="h-4 w-4 mr-1 text-yellow-400" />
            <span className="text-sm">{event.time}</span>
          </div>

          <p className="text-gray-300 mb-6 text-sm leading-relaxed">{event.description}</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center">
                <Star className="h-3 w-3 mr-1 text-yellow-400" />
                Registration Fee
              </div>
              <div className="text-sm font-medium text-white">{event.registrationFee}</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center">
                <Award className="h-3 w-3 mr-1 text-red-400" />
                Prize Pool
              </div>
              <div className="text-sm font-medium text-white">{event.prizePool}</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center">
                <Users className="h-3 w-3 mr-1 text-green-400" />
                Team Size
              </div>
              <div className="text-sm font-medium text-white">{event.teamSize}</div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
              <div className="text-xs text-gray-400 flex items-center">
                <Target className="h-3 w-3 mr-1 text-purple-400" />
                Last Date
              </div>
              <div className="text-sm font-medium text-white">{event.lastDate}</div>
            </div>
          </div>

          <div className="flex gap-3">
            <motion.a
              href={event.applyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-medium text-center hover:from-cyan-700 hover:to-blue-700 transition-all flex items-center justify-center"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Flame className="h-4 w-4 mr-2" />
              Apply Now
            </motion.a>
            <motion.a
              href={event.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-lg bg-gray-900 border border-gray-800 hover:bg-gray-800 hover:border-cyan-500/50 transition-all"
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <ExternalLink className="h-5 w-5 text-cyan-400" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-20">
        <CyberGrid />
        <CyberParticles />
        <CyberLines />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <GlitchText className="text-cyan-400">TECH</GlitchText>
            <span className="text-white"> </span>
            <GlitchText className="text-purple-400">EVENTS</GlitchText>
          </h1>
          <p className="text-lg text-center text-gray-400 mb-8 max-w-3xl mx-auto">
            Discover and participate in the latest tech events, hackathons, and competitions happening around you.
            Stay updated with upcoming opportunities to showcase your skills and connect with the tech community.
          </p>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search events..."
                className="w-full pl-10 pr-4 py-3 rounded-full bg-black/50 backdrop-blur-sm border border-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 h-5 w-5" />
              <select
                className="appearance-none pl-10 pr-10 py-3 rounded-full bg-black/50 backdrop-blur-sm border border-purple-500/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-white"
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-black">
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
              <ChevronRight className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 h-5 w-5 rotate-90 pointer-events-none" />
            </div>
          </div>
        </motion.div>

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <motion.div
              className="w-16 h-16 rounded-full border-4 border-cyan-500 border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </div>
        ) : filteredEvents.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={cyberContainer}
            initial="hidden"
            animate="visible"
          >
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-16">
            <motion.div
              className="text-6xl mb-4 inline-block"
              animate={floatAnimation}
            >
              🔍
            </motion.div>
            <h3 className="text-xl font-semibold text-white mb-2">No events found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Newsletter Section */}
        <motion.div
          className="mt-20 max-w-3xl mx-auto bg-black/40 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold mb-2 flex items-center justify-center">
              <Mail className="mr-2 text-cyan-400" size={24} />
              <GlitchText>STAY UPDATED</GlitchText>
            </h2>
            <p className="text-gray-400">
              Get notified about the latest tech events and competitions.
            </p>
          </div>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full bg-black/50 backdrop-blur-sm border border-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-white"
              required
            />
            <motion.button
              type="submit"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 transition-all transform hover:scale-105 font-medium flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Zap className="mr-2" size={18} />
              Subscribe
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default TechEvents;