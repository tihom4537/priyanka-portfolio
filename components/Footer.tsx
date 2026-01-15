'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo Section */}
          <div className="col-span-1">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 mb-4"
            >
              <div className="w-8 h-8 bg-white rounded-sm transform rotate-45"></div>
              <span className="text-2xl font-bold">PR</span>
            </motion.div>
            <p className="text-gray-400 text-sm">
              Dr. Priyanka Rathee<br />
              Assistant Professor<br />
              NIT Computer Science & Engineering
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Education', 'Publications', 'Books', 'Supervision', 'Patents', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Research Papers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Academic Profile
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Publications
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Department of CSE</li>
              <li>National Institute of Technology</li>
              <li>
                <a href="mailto:dr.priyanka@nith.ac.in" className="hover:text-white transition-colors">
                  dr.priyanka@nith.ac.in
                </a>
              </li>
              <li>
                <a href="tel:+911972254424" className="hover:text-white transition-colors">
                  +91-1972-254424
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Dr. Priyanka Rathee - All Rights Reserved.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="https://scholar.google.com/citations?hl=en&user=78gb3g8AAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                className="text-gray-400 hover:text-white transition-colors"
                title="Google Scholar"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://publons.com/researcher/4805095/dr-priyanka-rathee/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                className="text-gray-400 hover:text-white transition-colors"
                title="Publons"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0L0 7l4 2.18v6.81L12 24l8-7.99V9.18L24 7 12 0zm0 8.99l6 3.09v4.81L12 20l-6-3.11v-4.81L12 8.99z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://orcid.org/0000-0003-2379-5646"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                className="text-gray-400 hover:text-white transition-colors"
                title="ORCID"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm0 21.816c-5.414 0-9.816-4.402-9.816-9.816S6.586 2.184 12 2.184 21.816 6.586 21.816 12 17.414 21.816 12 21.816zm.051-3.314c-1.332 0-2.375-.741-2.375-2.043 0-1.302 1.043-2.043 2.375-2.043s2.375.741 2.375 2.043c0 1.302-1.043 2.043-2.375 2.043zm1.673-7.554c-.181-.226-.423-.34-.726-.34s-.545.114-.726.34c-.181.226-.272.498-.272.816s.091.59.272.816c.181.226.423.34.726.34s.545-.114.726-.34c.181-.226.272-.498.272-.816s-.091-.59-.272-.816z"/>
                </svg>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

