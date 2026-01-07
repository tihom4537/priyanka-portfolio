'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface Publication {
  title: string
  journal: string
  date: string
  type: 'impact-factor' | 'scopus' | 'conference' | 'book' | 'other'
  impactFactor?: string
  link?: string
}

const publications: Publication[] = [
  {
    title: 'A review of deep learning techniques used in agriculture',
    journal: 'Ecological Informatics/Elsevier',
    date: 'Jul 18, 2023',
    type: 'impact-factor',
    impactFactor: '5.1',
  },
  {
    title: 'A Novel Deep Convolutional Neural Network based Classification of Arrhythmia',
    journal: 'International Journal of Next-Generation/Web of science',
    date: 'Mar 15, 2023',
    type: 'scopus',
  },
  {
    title: 'Analytical Modelling of Back-off Process of IEEE 802.11p using Continuous Markov Chain in VANETs',
    journal: 'International Journal of Computer Applications',
    date: 'Aug 18, 2017',
    type: 'other',
  },
  {
    title: 'Performance Analysis of IEEE 802.11P with retry limits using CTMC',
    journal: 'Proceedings of WRFER International Conference',
    date: 'Jul 2, 2017',
    type: 'conference',
  },
  {
    title: 'Performance Analysis of IEEE 802.11p in the Presence of Hidden Terminals',
    journal: 'Wireless Personal Communications, Springer',
    date: 'Mar 19, 2016',
    type: 'other',
  },
  {
    title: 'Effect of Imperfect Sensing on the Protection of Primary User and Performance of Multi-Users Environment',
    journal: 'Fifth International Conference on Advanced Computing and Communication Technologies (ACCT) 2015, IEEE',
    date: 'Feb 22, 2015',
    type: 'conference',
  },
  {
    title: 'Performance analysis of IEEE 802.11 in presence of hidden terminals for wireless networks',
    journal: 'Springer',
    date: 'Dec 21, 2014',
    type: 'other',
  },
  {
    title: 'Internet and web programming',
    journal: 'GJUS&T Press',
    date: 'Jun 4, 2014',
    type: 'book',
    link: '#',
  },
  {
    title: 'Routing protocol solving cross edge problem in VANET',
    journal: 'proceedings of national conference on converging technologies beyond 2020',
    date: 'Apr 6, 2011',
    type: 'conference',
  },
  {
    title: 'Algorithm for solving cross edge problem by GEOCROSS routing protocol in VANET',
    journal: 'CIIT international journal of wireless communication',
    date: 'Apr 4, 2011',
    type: 'other',
  },
  {
    title: 'Junction cross link removal using GEOCROSS routing protocol in VANET',
    journal: 'Proceedings of International conference on smart technologies, Chennai, India',
    date: 'Jan 4, 2011',
    type: 'conference',
  },
]

export default function Publications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'impact-factor':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'scopus':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'conference':
        return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'book':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getBadgeText = (type: string, impactFactor?: string) => {
    switch (type) {
      case 'impact-factor':
        return `Impact Factor: ${impactFactor}`
      case 'scopus':
        return 'Scopus Indexed'
      case 'conference':
        return 'Conference Paper'
      case 'book':
        return 'Book'
      default:
        return 'Publication'
    }
  }

  return (
    <section id="publications" ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Publications
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Research contributions in top-tier journals and conferences
          </p>
        </motion.div>

        <div className="space-y-6">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-accent-purple"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {pub.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-gray-600 font-medium">{pub.journal}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{pub.date}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getBadgeColor(
                        pub.type
                      )}`}
                    >
                      {getBadgeText(pub.type, pub.impactFactor)}
                    </span>
                  </div>
                </div>
                {pub.link && (
                  <motion.a
                    href={pub.link}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors text-sm font-medium whitespace-nowrap"
                  >
                    View Publication
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Total Publications', value: publications.length },
            { label: 'Impact Factor Journals', value: 1 },
            { label: 'Scopus Indexed', value: 1 },
            { label: 'Conference Papers', value: 4 },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <div className="text-3xl font-bold text-accent-purple mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

