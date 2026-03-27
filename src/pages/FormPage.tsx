import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Form from '../sections/Form'
import ParticleBackground from '../components/ParticleBackground'

const FormPage = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Particle background */}
      <ParticleBackground />
      
      {/* Grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-[1]" />
      
      {/* Main content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <main>
          <Form />
        </main>
      </motion.div>
    </div>
  )
}

export default FormPage