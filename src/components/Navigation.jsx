import { motion } from 'framer-motion'
import { Home, Play, Trophy, TrendingUp } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { icon: Home, label: 'ホーム', path: '/' },
    { icon: TrendingUp, label: 'ランキング', path: '/ranking' },
    { icon: Play, label: 'メディア', path: '/media' },
    { icon: Trophy, label: '結果', path: '/results' },
  ]

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-dark-800/90 backdrop-blur-md border-t border-dark-700"
    >
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-between max-w-xs mx-auto">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <motion.button
                key={item.path}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'text-primary-400 bg-primary-500/20' 
                    : 'text-dark-400 hover:text-white hover:bg-dark-700'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 w-1 h-1 bg-primary-400 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation



