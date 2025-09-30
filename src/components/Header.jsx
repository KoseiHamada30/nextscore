import { motion } from 'framer-motion'
import { Bell, User, Award } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      // ホームページにいる場合は一番上にスクロール
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // 他のページの場合はホームページに移動
      navigate('/')
    }
  }

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 bg-dark-800/80 backdrop-blur-md border-b border-dark-700"
    >
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogoClick}
          className="text-left"
        >
          <h1 className="text-xl font-display font-bold gradient-text">
            Next Score
          </h1>
          <p className="text-xs text-dark-400">スポーツ予想サイト</p>
        </motion.button>
        
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/achievements')}
            className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors relative"
          >
            <Award className="w-5 h-5 text-yellow-400" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors relative"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-secondary-500 rounded-full animate-pulse"></span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors"
          >
            <User className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
