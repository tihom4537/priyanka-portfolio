'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const education = [
  {
    degree: 'PhD',
    year: '2018',
    institution: 'Guru Jambheshwar University of Science & Technology, Hisar, Haryana',
  },
  {
    degree: 'MTech',
    year: '2011',
    institution: 'Kurukshetra University, Haryana',
  },
  {
    degree: 'BTech',
    year: '2008',
    institution: 'Maharashi Dayanand University, Rohtak, Haryana',
  },
]

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Educational Qualification
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all border-l-4 border-accent-purple"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                  <p className="text-gray-600">{edu.institution}</p>
                </div>
                <div className="text-right">
                  <span className="text-accent-purple font-bold text-xl">{edu.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

