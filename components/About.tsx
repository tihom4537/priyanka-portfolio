'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      icon: '🎓',
      title: 'Academic Excellence',
      description: 'Expertise in Computer Science & Engineering with a focus on research and innovation.',
    },
    {
      icon: '📚',
      title: 'Research Publications',
      description: 'Multiple publications in top-tier journals including Elsevier and Springer.',
    },
    {
      icon: '🔬',
      title: 'Deep Learning & AI',
      description: 'Specialized knowledge in deep learning techniques, particularly in agriculture and healthcare.',
    },
    {
      icon: '🌐',
      title: 'Network Protocols',
      description: 'Research expertise in VANETs, IEEE 802.11p, and wireless communication protocols.',
    },
  ]

  return (
    <section id="about" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-start space-x-3">
              <div className="w-1 h-full bg-accent-purple"></div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Guiding Research Excellence
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  As an Assistant Professor in the Department of Computer Science & Engineering 
                  at the National Institute of Technology, I am dedicated to advancing the field 
                  through cutting-edge research and quality education.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  My research focuses on deep learning applications, particularly in agriculture 
                  and healthcare, as well as wireless network protocols and VANETs. I have 
                  published extensively in renowned journals and conferences, contributing to 
                  the academic community's knowledge base.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: '10+', label: 'Publications' },
            { number: '5.1', label: 'Impact Factor' },
            { number: '15+', label: 'Years Experience' },
            { number: '100%', label: 'Dedication' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-accent-purple mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

