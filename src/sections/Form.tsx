import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Calendar, 
  Heart, 
  MessageSquare, 
  Check, 
  Send,
  ArrowUp
} from 'lucide-react'

interface FormData {
  fullName: string
  email: string
  phone: string
  department: string
  year: string
  interests: string[]
  message: string
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  department: '',
  year: '',
  interests: [],
  message: '',
}

const departments = [
  'AIML',
  'BT',
  'BME',
  'COE',
  'COPC',
  'COBS',
  'CHE',
  'CIE',
  'CCA',
  'ECE',
  'ENC',
  'EEC',
  'EVD',
  'EIC',
  'RAI',
  'MEE',
  'MEC',
  
]

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year']

const interestOptions = [
  'Web Development',
  'Mobile Apps',
  'AI/ML',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'DevOps',
  'UI/UX Design',
  'Blockchain',
  'IoT',
  'Game Development',
  'Open Source',
]

const Form = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const getProgress = () => {
    let progress = 0
    if (formData.fullName) progress += 10
    if (formData.email) progress += 10
    if (formData.phone) progress += 10
    if (formData.department) progress += 10
    if (formData.year) progress += 10
    if (formData.interests.length > 0) progress += 20
    if (formData.message && formData.message.length >= 20) progress += 30
    return progress
  }

  const handleSubmit = async () => {
    if (getProgress() < 100) return
    
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const progress = getProgress()
  const isComplete = progress === 100

  if (isSubmitted) {
    return <SuccessView />
  }

  return (
    <section id="form" className="relative py-32 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Apply </span>
            <span className="gradient-text">Now</span>
          </h2>
          <p className="text-white/50">
            Fill out the form below to join Nexus and start your journey.
          </p>
        </motion.div>

        {/* Sticky Progress Bar - SAME STYLE AS BEFORE */}
        <div className="sticky top-6 z-50 mb-8">
          <div className="glass rounded-2xl p-4 backdrop-blur-xl border border-white/10">
            <div className="flex justify-between text-sm text-white/50 mb-2">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-neon-blue rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              >
                <div className="h-full progress-shine" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Form Container - Single Scroll Form */}
        <div className="space-y-8">
          <div className="glass rounded-3xl p-8 sm:p-10">
            <div className="space-y-8">
              {/* Personal Information */}
              {/* <div className="space-y-6">
                <h3 className="font-display text-2xl font-semibold text-white flex items-center gap-3">
                  <User className="w-6 h-6 text-purple-400" />
                  Personal Information
                </h3>
                
                <div className="space-y-5">
                  <FloatingLabelInput
                    label="Full Name"
                    icon={User}
                    value={formData.fullName}
                    onChange={(value) => updateFormData('fullName', value)}
                    isFocused={focusedField === 'fullName'}
                    onFocus={() => setFocusedField('fullName')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter your full name"
                  />

                  <FloatingLabelInput
                    label="Email Address"
                    icon={Mail}
                    type="email"
                    value={formData.email}
                    onChange={(value) => updateFormData('email', value)}
                    isFocused={focusedField === 'email'}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="your.email@example.com"
                  />

                  <FloatingLabelInput
                    label="Phone Number"
                    icon={Phone}
                    type="tel"
                    value={formData.phone}
                    onChange={(value) => updateFormData('phone', value)}
                    isFocused={focusedField === 'phone'}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="+1 234 567 890"
                  />
                </div>
              </div> */}

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Academic Details */}
              <div className="space-y-6">
                <h3 className="font-display text-2xl font-semibold text-white flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-purple-400" />
                  Academic Details
                </h3>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm text-white/60 mb-3">
                      Department / Branch
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {departments.map((dept) => (
                        <motion.button
                          key={dept}
                          type="button"
                          onClick={() => updateFormData('department', dept)}
                          className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                            formData.department === dept
                              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                              : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {dept}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* <div>
                    <label className="block text-sm text-white/60 mb-3">
                      Year of Study
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {years.map((year) => (
                        <motion.button
                          key={year}
                          type="button"
                          onClick={() => updateFormData('year', year)}
                          className={`px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                            formData.year === year
                              ? 'bg-neon-blue text-black shadow-lg shadow-blue-500/25'
                              : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {year}
                        </motion.button>
                      ))}
                    </div>
                  </div> */}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Interests */}
              <div className="space-y-6">
                <h3 className="font-display text-2xl font-semibold text-white flex items-center gap-3">
                  <Heart className="w-6 h-6 text-purple-400" />
                  Your Interests
                </h3>
                <p className="text-white/50 text-sm">
                  <Heart className="w-4 h-4 inline mr-2" />
                  Select all that apply
                </p>

                <div className="flex flex-wrap gap-3">
                  {interestOptions.map((interest) => (
                    <motion.button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        formData.interests.includes(interest)
                          ? 'bg-gradient-to-r from-purple-500 to-neon-blue text-white shadow-lg'
                          : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {formData.interests.includes(interest) && (
                        <Check className="w-3 h-3 inline mr-1" />
                      )}
                      {interest}
                    </motion.button>
                  ))}
                </div>

                {formData.interests.length > 0 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-purple-400"
                  >
                    {formData.interests.length} interest{formData.interests.length > 1 ? 's' : ''} selected
                  </motion.p>
                )}
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Why Join */}
              <div className="space-y-6">
                <h3 className="font-display text-2xl font-semibold text-white flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-purple-400" />
                  Why Join Nexus?
                </h3>

                <div>
                  <label className="block text-sm text-white/60 mb-3">
                    Tell us about yourself and why you want to join
                  </label>
                  <div className="relative">
                    <textarea
                      value={formData.message}
                      onChange={(e) => updateFormData('message', e.target.value)}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="I want to join Nexus because..."
                      rows={5}
                      className={`w-full px-5 py-4 bg-white/5 border rounded-2xl text-white placeholder-white/30 resize-none transition-all duration-300 ${
                        focusedField === 'message'
                          ? 'border-purple-500 shadow-lg shadow-purple-500/20'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    />
                    <div className="absolute bottom-4 right-4 text-xs text-white/40">
                      {formData.message.length} / 20+ chars
                    </div>
                  </div>
                  <p className="text-sm text-white/40 mt-2">
                    Minimum 20 characters recommended
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pb-8">
            <motion.button
              onClick={handleSubmit}
              disabled={!isComplete || isSubmitting}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all ${
                isComplete && !isSubmitting
                  ? 'bg-gradient-to-r from-purple-600 to-neon-blue text-white shadow-lg shadow-purple-500/25'
                  : 'bg-white/10 text-white/40 cursor-not-allowed'
              }`}
              whileHover={isComplete && !isSubmitting ? { scale: 1.02 } : {}}
              whileTap={isComplete && !isSubmitting ? { scale: 0.98 } : {}}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Submit Application
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Scroll to top button */}
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 glass p-3 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-purple-500 transition-all z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  )
}

// Floating Label Input Component
interface FloatingLabelInputProps {
  label: string
  icon: React.ComponentType<{ className?: string }>
  type?: string
  value: string
  onChange: (value: string) => void
  isFocused: boolean
  onFocus: () => void
  onBlur: () => void
  placeholder: string
}

const FloatingLabelInput = ({
  label,
  icon: Icon,
  type = 'text',
  value,
  onChange,
  isFocused,
  onFocus,
  onBlur,
  placeholder,
}: FloatingLabelInputProps) => {
  const isActive = isFocused || value.length > 0

  return (
    <div className="relative">
      <motion.label
        className="absolute left-12 text-white/50 pointer-events-none origin-left"
        animate={{
          y: isActive ? -28 : 14,
          scale: isActive ? 0.85 : 1,
          color: isFocused ? 'rgba(168, 85, 247, 1)' : 'rgba(255, 255, 255, 0.5)',
        }}
        transition={{ duration: 0.2 }}
      >
        {label}
      </motion.label>
      <div className="relative">
        <Icon className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
          isFocused ? 'text-purple-400' : 'text-white/40'
        }`} />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={isFocused ? placeholder : ''}
          className={`w-full pl-12 pr-4 py-4 bg-white/5 border rounded-2xl text-white transition-all duration-300 ${
            isFocused
              ? 'border-purple-500 shadow-lg shadow-purple-500/20'
              : 'border-white/10 hover:border-white/20'
          }`}
        />
        {isFocused && (
          <motion.div
            layoutId="inputGlow"
            className="absolute inset-0 rounded-2xl bg-purple-500/10 -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </div>
    </div>
  )
}

// Success View Component
const SuccessView = () => (
  <section id="form" className="relative py-32 overflow-hidden">
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="glass rounded-3xl p-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-500 to-neon-blue flex items-center justify-center shadow-2xl shadow-purple-500/30"
        >
          <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <motion.path
              d="M5 13l4 4L19 7"
              className="animate-checkmark"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="font-display text-3xl font-bold text-white mb-4"
        >
          Application Submitted!
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-white/60 mb-8"
        >
          Thank you for applying to Nexus! We&apos;ll review your application and get back to you soon.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-4"
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-6 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors"
          >
            Back to Home
          </button>
        </motion.div>
      </motion.div>
    </div>
  </section>
)

export default Form