import { motion } from 'framer-motion'
import { Calendar, MapPin, Tv } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const MatchCard = ({ match, index }) => {
  const navigate = useNavigate()

  const handleCardClick = () => {
    navigate(`/match/${match.id}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleCardClick}
      className="bg-dark-800 rounded-2xl p-4 border border-dark-700 cursor-pointer card-hover"
    >
      {/* スポーツ種別バッジ */}
      <div className="flex items-center justify-between mb-3">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          match.sport === 'サッカー' 
            ? 'bg-blue-500/20 text-blue-400' 
            : 'bg-orange-500/20 text-orange-400'
        }`}>
          {match.sport}
        </span>
        <span className="text-xs text-dark-400">{match.league}</span>
      </div>

      {/* チーム対戦 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">{match.homeTeam.short}</span>
          </div>
          <div>
            <h3 className="font-semibold text-white">{match.homeTeam.name}</h3>
            <p className="text-xs text-dark-400">{match.homeTeam.record}</p>
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-bold text-white">VS</div>
          <div className="text-xs text-dark-400">予想</div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div>
            <h3 className="font-semibold text-white text-right">{match.awayTeam.name}</h3>
            <p className="text-xs text-dark-400 text-right">{match.awayTeam.record}</p>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">{match.awayTeam.short}</span>
          </div>
        </div>
      </div>

      {/* フック */}
      <div className="bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-xl p-3 mb-4">
        <p className="text-sm font-semibold text-white leading-relaxed">
          {match.hook}
        </p>
      </div>

      {/* 試合情報 */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-xs text-dark-400">
          <Calendar className="w-4 h-4" />
          <span>{match.date}</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-dark-400">
          <MapPin className="w-4 h-4" />
          <span>{match.venue}</span>
        </div>
        {match.broadcast && (
          <div className="flex items-center space-x-2 text-xs text-dark-400">
            <Tv className="w-4 h-4" />
            <span>{match.broadcast}</span>
          </div>
        )}
      </div>

      {/* 予想ボタン */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleCardClick}
        className="w-full mt-4 button-primary"
      >
        詳細予想を見る
      </motion.button>
    </motion.div>
  )
}

export default MatchCard



