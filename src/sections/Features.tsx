import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const headerY = useTransform(scrollYProgress, [0, 0.3], [100, 0])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])

  return (
    <section
      ref={containerRef}
      id="features"
      className="relative py-32 overflow-hidden"
    >
      {/* Section header */}
      <motion.div
        style={{ y: headerY, opacity: headerOpacity }}
        className="text-center mb-20 px-4"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
        >
          <span className="gradient-text">Unlock Your Potential</span>
        </motion.h2>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  )
}

export default Features