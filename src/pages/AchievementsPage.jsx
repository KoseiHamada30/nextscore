import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '../components/Header'
import Navigation from '../components/Navigation'
import Achievements from '../components/Achievements'

const AchievementsPage = () => {
  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      {/* ヒーローセクション */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="px-4 py-6"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold gradient-text mb-2">
            アチーブメント
          </h1>
          <p className="text-dark-300 text-sm leading-relaxed">
            実績を集めてレベルアップ！<br />
            様々な目標に挑戦しよう
          </p>
        </div>
      </motion.section>

      {/* アチーブメント */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="px-4 py-6"
      >
        <Achievements />
      </motion.section>

      <Navigation />
    </div>
  )
}

export default AchievementsPage

