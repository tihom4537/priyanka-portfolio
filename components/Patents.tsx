'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const patents = [
  {
    name: 'AIR WRITING CANVAS USING MACHINE LEARNING BASED DYNAMIC HAND LANDMARKS RECOGNITION',
    regNo: 'SW-17088/2023',
    date: '14/08/2023',
    organization: 'Copyright office, Government of India',
    status: 'Patent and Copyright information',
  },
  {
    name: 'A FAN ASSEMBLY FOR DIRECTIONAL AIR BLOWING WITH AIR PURIFICATION SYSTEM',
    regNo: '202311032588',
    date: '09/05/2023',
    organization: 'Patent Office, Government of India',
    status: 'Granted',
  },
  {
    name: 'A SMART FAN ASSEMBLY FOR MULTI- DIRECTIONAL AIR BLOWING WITH AIR PURIFICATION SYSTEM',
    regNo: '202311077105',
    date: '11/11/2023',
    organization: 'Patent Office, Government of India',
    status: 'Filled',
  },
]

export default function Patents() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const getStatusColor = (status: string) => {
    if (status === 'Granted') return 'bg-green-100 text-green-800 border-green-300'
    if (status === 'Filled') return 'bg-blue-100 text-blue-800 border-blue-300'
    return 'bg-yellow-100 text-yellow-800 border-yellow-300'
  }

  return (
    <section id="patents" ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Patents
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-6">
          {patents.map((patent, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.01, x: 5 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all border-l-4 border-accent-green"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{patent.name}</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Registration No:</span>
                    <span className="ml-2 font-medium text-gray-900">{patent.regNo}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Date:</span>
                    <span className="ml-2 font-medium text-gray-900">{patent.date}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Organization:</span>
                    <span className="ml-2 font-medium text-gray-900">{patent.organization}</span>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(patent.status)}`}>
                      {patent.status}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

