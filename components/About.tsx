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
      title: 'PhD Qualified',
      description: 'PhD from Guru Jambheshwar University of Science & Technology, Hisar (2018)',
    },
    {
      icon: '🔬',
      title: 'Research Expertise',
      description: 'IoT, IoV, AIoT, Generative AI, WSN, Adhoc Networks, Vehicular Networks',
    },
    {
      icon: '📚',
      title: 'Extensive Publications',
      description: 'Multiple SCI, Scopus indexed publications in top-tier journals including Elsevier and Springer',
    },
    {
      icon: '🏆',
      title: 'Fellow IETE',
      description: 'Professional recognition and leadership in IEEE Young Professionals, Delhi Section',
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
                  Research & Academic Excellence
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Dr. Priyanka Rathee is an Assistant Professor in the Department of Computer Science & Engineering 
                  at the National Institute of Technology, Hamirpur (H.P). With a PhD from Guru Jambheshwar University 
                  of Science & Technology, Hisar (2018), she brings extensive expertise in research and education.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  <strong>Specialization:</strong> IoT, IoV, AIoT, Generative AI, WSN
                </p>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Research Interests:</strong> Adhoc Networks, Wireless Sensor Networks, Vehicular Networks, 
                  Internet of Things, IoV, Generative AI, AIoT. Her research focuses on network optimization, 
                  machine learning applications, and emerging technologies in wireless communication systems.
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

        {/* Profile Links */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-purple-50 to-blue-50 p-8 rounded-xl mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Profile Links</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <motion.a
              href="https://scholar.google.com/citations?hl=en&user=78gb3g8AAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>
                </svg>
              </div>
              <span className="text-gray-700 font-medium">Google Scholar</span>
            </motion.a>
            <motion.a
              href="https://publons.com/researcher/4805095/dr-priyanka-rathee/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0L0 7l4 2.18v6.81L12 24l8-7.99V9.18L24 7 12 0zm0 8.99l6 3.09v4.81L12 20l-6-3.11v-4.81L12 8.99z"/>
                </svg>
              </div>
              <span className="text-gray-700 font-medium">Publons</span>
            </motion.a>
            <motion.a
              href="https://orcid.org/0000-0003-2379-5646"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm0 21.816c-5.414 0-9.816-4.402-9.816-9.816S6.586 2.184 12 2.184 21.816 6.586 21.816 12 17.414 21.816 12 21.816zm.051-3.314c-1.332 0-2.375-.741-2.375-2.043 0-1.302 1.043-2.043 2.375-2.043s2.375.741 2.375 2.043c0 1.302-1.043 2.043-2.375 2.043zm1.673-7.554c-.181-.226-.423-.34-.726-.34s-.545.114-.726.34c-.181.226-.272.498-.272.816s.091.59.272.816c.181.226.423.34.726.34s.545-.114.726-.34c.181-.226.272-.498.272-.816s-.091-.59-.272-.816z"/>
                </svg>
              </div>
              <span className="text-gray-700 font-medium">ORCID</span>
            </motion.a>
            <motion.a
              href="https://portfolios.nith.ac.in/index.php?/nith/dr-priyanka"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-gray-700 font-medium">NIT Hamirpur Profile</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: '15+', label: 'Journal Publications' },
            { number: '10+', label: 'Conference Papers' },
            { number: '30+', label: 'Research Supervisions' },
            { number: '5+', label: 'Years Teaching' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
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
