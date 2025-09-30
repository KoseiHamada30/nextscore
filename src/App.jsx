import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import LoadingAnimation from './components/LoadingAnimation'
import HomePage from './pages/HomePage'
import MatchPredictionPage from './pages/MatchPredictionPage'
import MediaPage from './pages/MediaPage'
import ResultsPage from './pages/ResultsPage'
import RankingPage from './pages/RankingPage'
import AchievementsPage from './pages/AchievementsPage'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingAnimation key="loading" onComplete={handleLoadingComplete} />
          ) : (
            <motion.div
              key="app"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="min-h-screen"
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/match/:id" element={<MatchPredictionPage />} />
                <Route path="/ranking" element={<RankingPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
              </Routes>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  )
}

export default App
