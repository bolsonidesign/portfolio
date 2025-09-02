import { SpotlightBorder } from '../components/SpotlightBorder'
import { TextScramble } from '../components/core/text-scramble'
import { motion } from 'motion/react'

const Home = () => {
  return (
    <div className="min-h-screen bg-zinc-900">
      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <motion.section 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-base font-medium text-zinc-100 tracking-tight">
            Mateus Bolsoni
          </h1>
          <motion.p 
            className="text-base text-zinc-400 leading-relaxed mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Staff Product Designer | Design Engineer
          </motion.p>
          <motion.p 
            className="text-base text-zinc-300 leading-relaxed mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Focused on solving complex challenges. Bridging the gap between design and development. I build SaaS products that scale and thrive.
          </motion.p>
          <motion.p 
            className="text-zinc-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            Currently building{' '}
            <span className="text-zinc-100 font-medium">Peruse</span>
          </motion.p>
        </motion.section>

        {/* Divider */}
        <motion.hr 
          className="border-zinc-700 mb-16"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        />

        {/* Projects Section */}
        <motion.section 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <h2 className="text-base font-medium text-zinc-100 tracking-tight">
            Selected work
          </h2>
          <p className="text-base text-zinc-400 leading-relaxed mb-6">
            2018 - 2025
          </p>
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
            >
              <SpotlightBorder>
                <div className="relative">
                  <div className="w-full md:max-w-[calc(100%-10rem)]">
                    <h3 className="text-base font-medium text-zinc-100 mb-1">
                      Peruse freight auditing
                    </h3>
                    <p className="text-base text-zinc-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    </p>
                  </div>
                  <div className="absolute top-0 right-0 overflow-visible hidden md:block">
                    <div className="w-36 h-45 bg-zinc-800 border border-zinc-700 rounded-lg shadow-sm overflow-hidden transform transition-transform duration-300 -rotate-[5deg] group-hover:-translate-y-1 group-hover:scale-105 group-hover:rotate-0">
                      <div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                        <div className="text-blue-500 text-xs font-medium">Preview</div>
                      </div>
                      {/* Document lines */}
                      <div className="absolute top-2 left-2 right-2 space-y-1">
                        <div className="h-0.5 bg-blue-200 rounded"></div>
                        <div className="h-0.5 bg-blue-200 rounded w-3/4"></div>
                        <div className="h-0.5 bg-blue-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightBorder>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              <SpotlightBorder>
                <div className="relative">
                  <div className="w-full md:max-w-[calc(100%-10rem)]">
                    <h3 className="text-base font-medium text-zinc-100 mb-1">
                      VTEX Subscriptions
                    </h3>
                    <p className="text-base text-zinc-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    </p>
                  </div>
                  <div className="absolute top-0 right-0 overflow-visible hidden md:block">
                    <div className="w-36 h-45 bg-zinc-800 border border-zinc-700 rounded-lg shadow-sm overflow-hidden transform transition-transform duration-300 -rotate-[5deg] group-hover:-translate-y-1 group-hover:scale-105 group-hover:rotate-0">
                      <div className="w-full h-full bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                        <div className="text-green-500 text-xs font-medium">Preview</div>
                      </div>
                      {/* Document lines */}
                      <div className="absolute top-2 left-2 right-2 space-y-1">
                        <div className="h-0.5 bg-green-200 rounded"></div>
                        <div className="h-0.5 bg-green-200 rounded w-3/4"></div>
                        <div className="h-0.5 bg-green-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightBorder>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.7 }}
            >
              <SpotlightBorder>
                <div className="relative">
                  <div className="w-full md:max-w-[calc(100%-10rem)]">
                    <h3 className="text-base font-medium text-zinc-100 mb-1">
                      Kamion onboarding
                    </h3>
                    <p className="text-base text-zinc-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    </p>
                  </div>
                  <div className="absolute top-0 right-0 overflow-visible hidden md:block">
                    <div className="w-36 h-45 bg-zinc-800 border border-zinc-700 rounded-lg shadow-sm overflow-hidden transform transition-transform duration-300 -rotate-[5deg] group-hover:-translate-y-1 group-hover:scale-105 group-hover:rotate-0">
                      <div className="w-full h-full bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
                        <div className="text-purple-500 text-xs font-medium">Preview</div>
                      </div>
                      {/* Document lines */}
                      <div className="absolute top-2 left-2 right-2 space-y-1">
                        <div className="h-0.5 bg-purple-200 rounded"></div>
                        <div className="h-0.5 bg-purple-200 rounded w-3/4"></div>
                        <div className="h-0.5 bg-purple-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightBorder>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default Home