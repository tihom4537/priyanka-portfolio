'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const teachingExperience = [
  {
    position: 'Assistant Professor',
    department: 'National Institute of Technology, Hamirpur (H.P)',
    from: '24/09/2019',
    to: '30/04/2025',
    experience: '5 years',
  },
  {
    position: 'Assistant Professor (Adhoc)',
    department: 'Department of Computer Science, University of Delhi',
    from: '20/06/2018',
    to: '23/09/2019',
    experience: '1.2 years',
  },
  {
    position: 'Assistant Professor (Adhoc)',
    department: 'BNC, University of Delhi',
    from: '06/02/2018',
    to: '20/05/2018',
    experience: '0.3 years',
  },
  {
    position: 'Assistant Professor (Adhoc)',
    department: 'SPMC, University of Delhi',
    from: '25/07/2016',
    to: '04/01/2018',
    experience: '1.5 years',
  },
]

export default function TeachingExperience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="teaching" ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Teaching Experience
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-6">
          {teachingExperience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.01, x: 5 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all border-l-4 border-accent-blue"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{exp.position}</h3>
                  <p className="text-gray-600 mb-2">{exp.department}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span>From: {exp.from}</span>
                    <span>•</span>
                    <span>To: {exp.to}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-4 py-2 bg-accent-blue text-white rounded-lg font-semibold">
                    {exp.experience}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

