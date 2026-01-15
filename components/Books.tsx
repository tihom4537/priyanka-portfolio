'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const books = [
  {
    type: 'Book Chapter',
    title: 'Semantics for Delay-Tolerant Network (DTN). In Emerging Wireless Communication and Network Technologies',
    publisher: 'Springer, Singapore',
    authors: 'Priyanka Rathee',
    isbn: 'ISBN 978-981-13-0396-8',
    year: '2018',
  },
  {
    type: 'Book (Conference Proceedings)',
    title: 'Proceedings of International Conference on Applications of Computing and Communication Technology (ICACCT-2018)',
    publisher: 'Springer',
    authors: 'Deka, G.C., Kaiwartya, O., Vashisth, P., Priyanka Rathee',
    isbn: 'ISBN 978-981-13-2035-4',
    year: '2018',
  },
  {
    type: 'Book Chapter',
    title: 'Introduction to Blockchain and IoT. In: Kim S., Deka G. (eds) Advanced Applications of Blockchain Technology. Studies in Big Data, vol 60',
    publisher: 'Springer, Singapore',
    authors: 'Priyanka Rathee',
    isbn: 'ISBN 978-981-13-8775-3',
    year: '2019',
  },
  {
    type: 'Book',
    title: 'Basic Principles of an Operating System',
    publisher: 'BPB',
    authors: 'Priyanka Rathee',
    isbn: 'ISBN 978-93-88511-71-1',
    year: '2019',
  },
  {
    type: 'Book Chapter',
    title: 'Deep learning driven automated malaria parasite detection in thin blood smears',
    publisher: 'CRC Press',
    authors: 'Aryan Verma, Sejal Mansoori, Adithya Srivastava, Priyanka Rathee, Nagendra Pratap Singh',
    isbn: '9781003393580',
    year: '2023',
  },
  {
    type: 'Book Chapter',
    title: 'Augmentation of medical image dataset using GAN',
    publisher: 'CRC Press',
    authors: 'Harsh Sheth, Samridhi Singh, Nagendra Pratap Singh, Priyanka Rathee',
    isbn: '9781003393580',
    year: '2023',
  },
  {
    type: 'Book Chapter',
    title: 'A review on Cryptography and Blockchain for Internet of Things',
    publisher: 'Springer',
    authors: 'Praveen Prakash, Priyanka, Lalit Kumar Awasthi, Krishan Kumar',
    isbn: '978-3-031-60934-3',
    year: '2024',
  },
  {
    type: 'Book Chapter',
    title: 'Transformative Role of Wireless Sensor Networks in Modern Healthcare',
    publisher: 'De Gruyter Publications',
    authors: 'Priyanka',
    isbn: '[Accepted]',
    year: 'TBD',
  },
]

export default function Books() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="books" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Books & Chapters
          </h2>
          <div className="w-24 h-1 bg-accent-purple mx-auto"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-6">
          {books.map((book, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.01, x: 5 }}
              className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all border-l-4 border-yellow-400"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold mb-2">
                      {book.type}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{book.title}</h3>
                    <p className="text-gray-600 mb-1">
                      <strong>Publisher:</strong> {book.publisher}
                    </p>
                    <p className="text-sm text-gray-600 italic mb-2">{book.authors}</p>
                    <p className="text-sm text-gray-500">
                      <strong>ISBN:</strong> {book.isbn} • <strong>Year:</strong> {book.year}
                    </p>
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

