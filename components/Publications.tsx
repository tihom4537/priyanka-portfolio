'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

interface Publication {
  title: string
  journal: string
  authors: string
  year: string
  type: 'sci' | 'scopus' | 'esci' | 'sci-q1' | 'ugc' | 'conference'
  details?: string
}

const journalPublications: Publication[] = [
  {
    title: 'Performance Analysis of IEEE 802.11p in the Presence of Hidden Terminals',
    journal: 'Wireless Personal Communication',
    authors: 'Rathee Priyanka, Singh, R. and Kumar, S.',
    year: '2016',
    type: 'sci',
    details: '89(1), 61-78',
  },
  {
    title: 'Performance Analysis of IEEE 802.11p using continuous time Markov Chain',
    journal: 'Procedia Computer Science',
    authors: 'Priyanka',
    year: '2019',
    type: 'sci',
    details: '152, 309-315',
  },
  {
    title: 'Performance Analysis of IEEE 802.11 p Protocol with Retry Limit in VANETs: An Analytical study',
    journal: 'Procedia Computer Science',
    authors: 'Priyanka, Singh, R. and Kumar, S.',
    year: '2019',
    type: 'sci',
    details: '152, 195-203',
  },
  {
    title: 'Analytical Modelling of Back-off Process of IEEE 802.11p using Continuous Markov Chain in VANETs',
    journal: 'International Journal of Computer Applications',
    authors: 'Priyanka, Singh, R. and Kumar, S.',
    year: '2017',
    type: 'ugc',
    details: '172(9):14-20, August 2017. ISSN 0975 - 8887',
  },
  {
    title: 'A Novel Deep Convolutional Neural Network based Classification of Arrhythmia',
    journal: 'International Journal of Next-Generation Computing',
    authors: 'Rathee, P., Shirsath, M., Awasthi, L. K., & Chauhan, N.',
    year: '2023',
    type: 'scopus',
    details: 'Vol. 14, No. 2, March 2023',
  },
  {
    title: 'A review of Deep Learning techniques used in agriculture',
    journal: 'Ecological Informatics, Elsevier',
    authors: 'Ishana Atri, Lalit Awasthi, Ph.D; Dr.Teek Sharma, Ph.D; Dr. Priyanka Rathee, Ph.D',
    year: '2023',
    type: 'sci',
  },
  {
    title: 'Detection of Cardiac Abnormalities from 12-Lead ECG Using Complex Wavelet Sub-Band Features',
    journal: 'Biomedical Physics & Engineering Express, IOP Publishing Ltd',
    authors: 'Mondal, Sourav, Prakash Choudhary, and Priyanka Rathee',
    year: '2024',
    type: 'esci',
    details: 'Vol.10, No.3, 2024',
  },
  {
    title: 'HCN: Hybrid Capsule Network for Fetal Plane Classification in Ultrasound Images',
    journal: 'International Journal of Imaging Systems and Technology',
    authors: 'Tanwar, S. K., Choudhary, P., Priyanka, & Agrawal, T.',
    year: '2024',
    type: 'sci',
    details: '34(4), e23149',
  },
  {
    title: 'Robust classification model for identifying stroke patients utilising a machine learning-based ensemble stacking method',
    journal: 'Engineering Research Express. IOP Publishing Ltd',
    authors: 'Mondal, S., Choudhary, P., & Rathee, P.',
    year: '2025',
    type: 'esci',
  },
  {
    title: 'Efficient Workflow Scheduling in Cloud Computing Using Hybrid Algorithm',
    journal: 'IETE Journal of Research, Taylor and Francis',
    authors: 'Tewari, A., Goyal, N., Awasthi, L. K., & Priyanka',
    year: '2025',
    type: 'sci',
    details: '1-12',
  },
  {
    title: 'Enhancing IoT security: A comprehensive exploration of privacy, security measures, and advanced routing solutions',
    journal: 'Computer Networks, Elsevier',
    authors: 'Naik, A. C., Awasthi, L. K., Rathee, P., Sharma, T. P., & Verma, A.',
    year: '2025',
    type: 'sci-q1',
    details: '111045',
  },
  {
    title: 'ScrutNet: a deep ensemble network for detecting fake news in online text',
    journal: 'Social Network Analysis and Mining, Springer',
    authors: 'Verma, A., Priyanka, P., Khan, T., Singh, K., Yesufu, L. O., Ariffin, M. M., & Ahmadian, A.',
    year: '2025',
    type: 'sci-q1',
    details: '15(1), 21',
  },
  {
    title: 'Threshold-Guided Single-Hop Communication and Optimal Forwarder Placement for Energy-Efficient WBAN Routing',
    journal: 'IETE Journal of Research, Taylor and Francis',
    authors: 'Nagendra, Neeraj Dahiya, Priyanka & Aryan Verma',
    year: '2025',
    type: 'sci',
  },
]

const conferencePublications: Publication[] = [
  {
    title: 'Performance Analysis of IEEE 802.11P with retry limits using CTMC',
    journal: 'Proceedings of WRFER International Conference 2017, Delhi',
    authors: 'Priyanka, Singh, R. & Kumar, S',
    year: '2017',
    type: 'conference',
  },
  {
    title: 'Effect of Imperfect Sensing on the Protection of Primary User and Performance of Multi-Users Environment',
    journal: 'Fifth International Conference on Advanced Computing and Communication Technologies (ACCT) 2015, pp 304-308, IEEE 2015',
    authors: 'Indu, Singh, R., and Priyanka',
    year: '2015',
    type: 'conference',
    details: 'Print ISSN: 2319–9512 Online ISSN: 2319 – 9520',
  },
  {
    title: 'Performance Analysis of IEEE 802.11 in the Presence of Hidden Terminal for Wireless Networks',
    journal: 'Computational Intelligence in Data Mining-Volume 1, Springer (India) 2015',
    authors: 'Anita, Singh, R., Priyanka, Indu',
    year: '2015',
    type: 'conference',
    details: 'pp. 665-677, ISBN 978-81-322-2734-2',
  },
  {
    title: 'Skin cancer detection using Deep Learning Approach',
    journal: 'Seventh international conference on Smart Trends for Computing and Communication (SmartCom), Springer 2023',
    authors: 'Ankush, Samridhi Singh, Nagendra Pratap Singh, Priyanka',
    year: '2023',
    type: 'conference',
  },
  {
    title: 'Bell-pepper leaf bacterial spot detection using AlexNet and VGG-16',
    journal: 'Seventh international conference on Smart Trends for Computing and Communication (SmartCom), Springer 2023',
    authors: 'Kritarth Kapoor, Samridhi Singh, Nagendra Pratap Singh, Priyanka',
    year: '2023',
    type: 'conference',
  },
  {
    title: 'Feature-Based Linguistic Text Sentiment Analysis Using Stacked Meta-Ensemble Learning',
    journal: '15th International Conference on Computational Intelligence and Communication Networks (CICN)',
    authors: 'Kishan Kumar; Priyanka; Robin Singh Bhadoria',
    year: '2023',
    type: 'conference',
  },
  {
    title: 'Performance Evaluation of Energy Consumption for Optimal Relay Node Placement in WBANs Using Ant Colony Optimization with Game Theory',
    journal: '15th International Conference on Computational Intelligence and Communication Networks (CICN), Bangkok, Thailand, 2023',
    authors: 'A. Kumar, Priyanka, R. S. Bhadoria and A. Vyas',
    year: '2023',
    type: 'conference',
  },
  {
    title: 'S2VEM: Secure Summarized Video Encryption Mode',
    journal: 'International Conference on Computer, Electronics, Electrical Engineering & their Applications (IC2E3) 2024',
    authors: 'Praveen Prakash, Priyanka, Lalit Kumar Awasthi, Krishan Kumar, Shamal Kashid',
    year: '2024',
    type: 'conference',
  },
  {
    title: 'Intelligent Energy-Efficient WBAN Optimizing Model',
    journal: 'Intelligent Strategies for ICT. ICTCS 2024',
    authors: 'Nagendra, Neeraj Dahiya, Priyanka, Vanshika Singh, Ram Pal Singh',
    year: '2025',
    type: 'conference',
  },
]

export default function Publications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState<'journal' | 'conference'>('journal')

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'sci':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'sci-q1':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300'
      case 'scopus':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'esci':
        return 'bg-teal-100 text-teal-800 border-teal-300'
      case 'ugc':
        return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'conference':
        return 'bg-purple-100 text-purple-800 border-purple-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getBadgeText = (type: string) => {
    switch (type) {
      case 'sci':
        return 'SCI'
      case 'sci-q1':
        return 'SCI Q1'
      case 'scopus':
        return 'Scopus'
      case 'esci':
        return 'ESCI'
      case 'ugc':
        return 'UGC Listed'
      case 'conference':
        return 'Conference'
      default:
        return 'Publication'
    }
  }

  const displayPublications = activeTab === 'journal' ? journalPublications : conferencePublications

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

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-lg p-1 shadow-md inline-flex">
            <button
              onClick={() => setActiveTab('journal')}
              className={`px-8 py-3 rounded-md font-semibold transition-all ${
                activeTab === 'journal'
                  ? 'bg-accent-purple text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Journal Publications ({journalPublications.length})
            </button>
            <button
              onClick={() => setActiveTab('conference')}
              className={`px-8 py-3 rounded-md font-semibold transition-all ${
                activeTab === 'conference'
                  ? 'bg-accent-purple text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Conference Papers ({conferencePublications.length})
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {displayPublications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ scale: 1.01, x: 5 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-accent-purple"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {pub.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-gray-600 font-medium">{pub.journal}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{pub.year}</span>
                  </div>
                  {pub.details && (
                    <p className="text-sm text-gray-500 mb-2">{pub.details}</p>
                  )}
                  <p className="text-sm text-gray-600 italic mb-3">{pub.authors}</p>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getBadgeColor(
                        pub.type
                      )}`}
                    >
                      {getBadgeText(pub.type)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Total Publications', value: journalPublications.length + conferencePublications.length },
            { label: 'SCI Journals', value: journalPublications.filter(p => p.type === 'sci' || p.type === 'sci-q1').length },
            { label: 'Scopus Indexed', value: journalPublications.filter(p => p.type === 'scopus').length },
            { label: 'Conference Papers', value: conferencePublications.length },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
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
