'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const honors = [
  {
    title: 'Fellow IETE',
    activity: 'Professional Membership',
    givenBy: 'IETE',
    year: '2025',
  },
]

const exposure = [
  {
    title: 'Chairperson, IEEE Young Professionals, Delhi Section',
    description: 'This position and opportunity gives me an exposure on national and international platform in terms of International collaboration',
  },
]

export default function Honors() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="honors" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Honors & Recognitions
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-12">
          {/* Honors */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Honors & Recognitions Achieved</h3>
            <div className="space-y-6">
              {honors.map((honor, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.01, x: 5 }}
                  className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all border-l-4 border-accent-purple"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{honor.title}</h4>
                      <p className="text-gray-600 mb-1">
                        <strong>Activity:</strong> {honor.activity}
                      </p>
                      <p className="text-gray-600">
                        <strong>Given By:</strong> {honor.givenBy} • <strong>Year:</strong> {honor.year}
                      </p>
                    </div>
                    <div className="text-4xl">🏆</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* International and National Exposure */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">International and National Exposure</h3>
            <div className="space-y-6">
              {exposure.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.01, x: 5 }}
                  className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all border-l-4 border-accent-blue"
                >
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

