'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

interface Supervision {
  programme: string
  scholarName: string
  topic: string
  status: string
  year: string
  coSupervisor?: string
}

const supervisions: Supervision[] = [
  { programme: 'M.Tech', scholarName: 'Mahima Dubey (19M515)', topic: 'Energy Conservation Optimal Path Algorithm in Wireless Body Area Network', status: 'Completed', year: '2021' },
  { programme: 'M.Tech', scholarName: 'Saurabh Katoch (19M505)', topic: 'Using Genetic Algorithms for Deployment of Electric Vehicle Charging Stations', status: 'Completed', year: '2021' },
  { programme: 'M.Tech', scholarName: 'Rakesh Arya (19M512)', topic: 'Junction cross link removal in Vehicular Adhoc Networks', status: 'Completed', year: '2021' },
  { programme: 'M.Tech', scholarName: 'Prashant Kumar (20MCS008)', topic: 'Intelligent Traffic Management for High-Priority Vehicles', status: 'Completed', year: '2022' },
  { programme: 'M.Tech', scholarName: 'Mahesh Rajendra Shirsath (20MCS006)', topic: 'A Novel Deep Neural Network based Classification of Arrhythmia', status: 'Completed', year: '2022' },
  { programme: 'M.Tech', scholarName: 'Vineet Sharma (17MI514)', topic: 'Real-Time Decision Making Preemptive Service Based CS Recommendation and Reservation System For Electric Vehicles', status: 'Completed', year: '2022' },
  { programme: 'M.Tech', scholarName: 'Aakanksha (17MI549)', topic: 'Efficient Workflow Scheduling in Cloud Computing using Hybrid Algorithm', status: 'Completed', year: '2022' },
  { programme: 'M.Tech', scholarName: 'Namisha (17MI550)', topic: 'Workflow Scheduling by Multi Objective Genetic Approach with Ranking of Task in Cloud Environment', status: 'Completed', year: '2022' },
  { programme: 'M.Tech', scholarName: 'Sourav Kumar Tanwar (21MCS013)', topic: 'Automated classification of Fatal Ultrasound Images with Hybrid Capsule Network', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Yogesh Nimalkar (21MCS015)', topic: 'Exploring the efficacy of NLP and Deep learning Technique for depression detection', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Gudala Laya (185557)', topic: 'Efficient WBAN Routing by MultiObjective Optimization Genetic Algorithm', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Nakshatra Goyal (185531)', topic: 'Content Based Image retrieval for Retinal images using SIFT', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Ankush (185508)', topic: 'Skin cancer detection using deep learning approach', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Harsh Seth (185560)', topic: 'Augmentation of Medical Image dataset using GAN', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Karan Bharadwaj (185544)', topic: 'Routing scheduling for Drone Delivery System using Deep Reinforcement learning', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Kritarth Kapoor (185510)', topic: 'Bell-pepper leaf bacterial spot detection using Deep Learning approach', status: 'Completed', year: '2023' },
  { programme: 'M.Tech', scholarName: 'Abhishek Kapoor (22MCS012)', topic: 'Energy Efficient Cluster Head Replacement Algorithm in Wireless Sensor Networks', status: 'Completed', year: '2024', coSupervisor: 'Dr Robin Singh Bhadoria' },
  { programme: 'M.Tech', scholarName: 'Anshul (22MCS005)', topic: 'Relay Node Placement in Wireless Body Area Network Using Ant Colony Optimization with Game Theory', status: 'Completed', year: '2024', coSupervisor: 'Dr Robin Singh Bhadoria' },
  { programme: 'M.Tech', scholarName: 'Kishan (195568)', topic: 'BERT- based Meta-Stacked Ensemble Learning in Sentiment Analysis and Prediction', status: 'Completed', year: '2024', coSupervisor: 'Dr Robin Singh Bhadoria' },
  { programme: 'M.Tech', scholarName: 'Abhijeet (195536)', topic: 'Next-Gen CAPCHAs: Integrating Computer Vision for enhanced Security', status: 'Completed', year: '2024', coSupervisor: 'Dr Robin Singh Bhadoria' },
  { programme: 'M.Tech', scholarName: 'Arpita (195523)', topic: 'Image Steganography Technique using Discrete Wavelet Transform and Genetic Algorithm', status: 'Completed', year: '2024', coSupervisor: 'Dr Robin Singh Bhadoria' },
  { programme: 'M.Tech', scholarName: 'Kalash (195532)', topic: 'Vision Transformer based Classification of Harmful Pests', status: 'Completed', year: '2024', coSupervisor: 'Dr Preeti Soni' },
  { programme: 'M.Tech', scholarName: 'Mrigank (195516)', topic: 'Multicriteria Review-based Recommendation System Employing Transformer Model', status: 'Completed', year: '2024', coSupervisor: 'Dr Ram Prakash Sharma' },
  { programme: 'M.Tech', scholarName: 'Anurag (195511)', topic: 'Exploring Race Conditions in real world Applications', status: 'Completed', year: '2024', coSupervisor: 'Dr Nitin Gupta' },
  { programme: 'M.Tech', scholarName: 'Akhil (23MCS106)', topic: 'Precision Agriculture for better irrigation using IoT and Deep Learning', status: 'Completed', year: '2025' },
  { programme: 'M.Tech', scholarName: 'Raghav (23MCS009)', topic: 'Optimization of SWIPT using Beamforming', status: 'Completed', year: '2025' },
  { programme: 'PhD', scholarName: 'Praveen Prakash (23RCS004)', topic: 'Lightweight Security Model of Internet of Things System (Tentative)', status: 'Under Supervision', year: '2023', coSupervisor: 'Prof. Lalit Kumar Awasthi' },
  { programme: 'PhD', scholarName: 'Azmeera Chandu Naik (21RCS006)', topic: 'Development of a Trust Aware Secure Routing Strategy for the Internet of Things (IOT) Network', status: 'Under Supervision', year: '2021' },
  { programme: 'PhD', scholarName: 'Sourav Mondal (21RCS005)', topic: 'Brain Stroke Prediction using Machine Learning', status: 'Under Supervision', year: '2021' },
]

export default function ResearchSupervision() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [filter, setFilter] = useState<'all' | 'completed' | 'ongoing'>('all')

  const filteredSupervisions = supervisions.filter(s => {
    if (filter === 'completed') return s.status === 'Completed'
    if (filter === 'ongoing') return s.status === 'Under Supervision'
    return true
  })

  const completedCount = supervisions.filter(s => s.status === 'Completed').length
  const ongoingCount = supervisions.filter(s => s.status === 'Under Supervision').length

  return (
    <section id="supervision" ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Research Supervision
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Guiding students in cutting-edge research projects
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md inline-flex">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-md font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-accent-purple text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All ({supervisions.length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-6 py-2 rounded-md font-semibold transition-all ${
                filter === 'completed'
                  ? 'bg-accent-purple text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Completed ({completedCount})
            </button>
            <button
              onClick={() => setFilter('ongoing')}
              className={`px-6 py-2 rounded-md font-semibold transition-all ${
                filter === 'ongoing'
                  ? 'bg-accent-purple text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Ongoing ({ongoingCount})
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto space-y-4">
          {filteredSupervisions.map((supervision, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              whileHover={{ scale: 1.01, x: 5 }}
              className="bg-white rounded-lg p-5 shadow-md hover:shadow-lg transition-all border-l-4 border-accent-purple"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      supervision.programme === 'PhD' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {supervision.programme}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      supervision.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {supervision.status}
                    </span>
                    <span className="text-gray-500 text-sm">{supervision.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{supervision.scholarName}</h3>
                  <p className="text-gray-600 mb-2">{supervision.topic}</p>
                  {supervision.coSupervisor && (
                    <p className="text-sm text-gray-500">
                      <strong>Co-Supervisor:</strong> {supervision.coSupervisor}
                    </p>
                  )}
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
            { label: 'Total Supervisions', value: supervisions.length },
            { label: 'Completed', value: completedCount },
            { label: 'Ongoing', value: ongoingCount },
            { label: 'PhD Supervisions', value: supervisions.filter(s => s.programme === 'PhD').length },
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

