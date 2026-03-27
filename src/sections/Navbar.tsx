import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, User, LogOut } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const navLinks = [
  { name: 'Home', href: '#home', path: '/' },
  { name: 'Join Us', href: '#form', path: '/apply' },
  { name: 'Contact', href: '#footer', path: '/' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')
  const navigate = useNavigate()
  const location = useLocation()
  const { user, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Update active link based on current path
  useEffect(() => {
    if (location.pathname === '/') {
      setActiveLink('Home')
    } else if (location.pathname === '/apply') {
      setActiveLink('Join Us')
    }
  }, [location])

  const handleLogout = async () => {
    await signOut()
    navigate('/')
    setIsMobileMenuOpen(false)
  }

  const handleLinkClick = (name: string, href: string, path: string) => {
    setActiveLink(name)
    setIsMobileMenuOpen(false)
    
    if (path === '/apply') {
      // Check if user is logged in
      if (user) {
        navigate('/apply')
      } else {
        navigate('/login')
      }
    } else {
      // Navigate to home page first if not already there
      if (location.pathname !== '/') {
        navigate('/')
        // Wait for navigation to complete before scrolling
        setTimeout(() => {
          const element = document.querySelector(href)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
          }
        }, 100)
      } else {
        const element = document.querySelector(href)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }

  // Helper function to get user's display name
  const getDisplayName = () => {
    if (user?.name) return user.name
    if (user?.email) return user.email.split('@')[0]
    return 'User'
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3'
            : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${
              isScrolled
                ? 'glass-strong shadow-lg shadow-purple-500/10'
                : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <motion.a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                if (location.pathname !== '/') {
                  navigate('/')
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="flex items-center gap-2 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-display font-bold text-xl tracking-wide">
                Frosh
              </span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.name}
                  onClick={() => handleLinkClick(link.name, link.href, link.path)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    activeLink === link.name
                      ? 'text-white'
                      : 'text-white/60 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {activeLink === link.name && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-white/10 rounded-lg"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </motion.button>
              ))}
            </div>

            {/* Desktop Right Section - User Info & CTA */}
            <div className="hidden md:flex items-center gap-4">
              {/* User Info (if logged in) */}
              {user && (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg">
                    <User className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-white/70">
                      {getDisplayName()}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* CTA Button */}
              {user ? (
                <motion.button
                  onClick={() => handleLinkClick('Join Us', '#form', '/apply')}
                  className="relative px-6 py-2.5 bg-gradient-to-r from-purple-600 to-purple-500 text-white text-sm font-medium rounded-xl overflow-hidden group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">Apply Now</span>
                </motion.button>
              ) : (
                <motion.button
                  onClick={() => navigate('/login')}
                  className="relative px-6 py-2.5 bg-white/10 text-white text-sm font-medium rounded-xl hover:bg-white/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Sign In
                </motion.button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-40 px-4 md:hidden"
          >
            <div className="glass-strong rounded-2xl p-4 shadow-xl shadow-purple-500/10">
              <div className="flex flex-col gap-2">
                {/* Navigation Links */}
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleLinkClick(link.name, link.href, link.path)}
                    className={`px-4 py-3 text-left text-base font-medium rounded-xl transition-colors ${
                      activeLink === link.name
                        ? 'bg-purple-500/20 text-white'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </motion.button>
                ))}

                {/* User Info in Mobile Menu (if logged in) */}
                {user && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.1 }}
                    className="px-4 py-3 flex items-center justify-between bg-white/5 rounded-xl"
                  >
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-purple-400" />
                      <span className="text-white/70 text-sm">
                        {getDisplayName()}
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}

                {/* CTA Button in Mobile Menu */}
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (navLinks.length + (user ? 1 : 0)) * 0.1 }}
                  onClick={() => {
                    if (user) {
                      handleLinkClick('Join Us', '#form', '/apply')
                    } else {
                      navigate('/login')
                      setIsMobileMenuOpen(false)
                    }
                  }}
                  className="mt-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white text-center font-medium rounded-xl cursor-pointer"
                >
                  {user ? 'Apply Now' : 'Sign In'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar