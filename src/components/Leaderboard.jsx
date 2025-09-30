import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Medal, Crown, Star, TrendingUp, Users, Target, Zap } from 'lucide-react'

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([
    {
      id: 1,
      name: 'サッカーマスター',
      avatar: '⚽',
      predictions: 156,
      accuracy: 94,
      level: 25,
      streak: 12,
      badges: ['expert', 'streak', 'accurate'],
      isCurrentUser: false
    },
    {
      id: 2,
      name: 'データ分析師',
      avatar: '📊',
      predictions: 128,
      accuracy: 89,
      level: 22,
      streak: 8,
      badges: ['expert', 'data'],
      isCurrentUser: false
    },
    {
      id: 3,
      name: 'あなた',
      avatar: '👤',
      predictions: 15,
      accuracy: 87,
      level: 5,
      streak: 3,
      badges: ['rookie'],
      isCurrentUser: true
    },
    {
      id: 4,
      name: 'バスケット愛好家',
      avatar: '🏀',
      predictions: 45,
      accuracy: 76,
      level: 4,
      streak: 1,
      badges: ['rookie'],
      isCurrentUser: false
    },
    {
      id: 5,
      name: 'スポーツ初心者',
      avatar: '🌟',
      predictions: 8,
      accuracy: 68,
      level: 3,
      streak: 0,
      badges: ['rookie'],
      isCurrentUser: false
    }
  ])

  const [selectedTab, setSelectedTab] = useState('weekly')
  const [userStats, setUserStats] = useState({
    rank: 3,
    predictions: 15,
    level: 5,
    accuracy: 87,
    streak: 3,
    totalPredictions: 15,
    correctPredictions: 13
  })

  const badges = {
    expert: { icon: Crown, color: 'text-yellow-400', label: 'エキスパート' },
    streak: { icon: Zap, color: 'text-orange-400', label: '連勝王' },
    accurate: { icon: Target, color: 'text-green-400', label: '高精度' },
    data: { icon: TrendingUp, color: 'text-blue-400', label: 'データ分析' },
    rookie: { icon: Star, color: 'text-purple-400', label: 'ルーキー' }
  }

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Trophy className="w-6 h-6 text-yellow-400" />
      case 2: return <Medal className="w-6 h-6 text-gray-400" />
      case 3: return <Medal className="w-6 h-6 text-orange-400" />
      default: return <span className="text-lg font-bold text-dark-400">#{rank}</span>
    }
  }

  const getLevelColor = (level) => {
    if (level >= 20) return 'text-yellow-400'
    if (level >= 10) return 'text-blue-400'
    if (level >= 5) return 'text-green-400'
    return 'text-purple-400'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-2xl p-6 border border-orange-500/20"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-orange-500/20 rounded-lg">
          <Trophy className="w-6 h-6 text-orange-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">ランキング</h3>
          <p className="text-sm text-orange-300">みんなと競争しよう！</p>
        </div>
      </div>

      {/* タブ */}
      <div className="flex space-x-1 bg-dark-800 rounded-xl p-1 mb-6">
        {[
          { id: 'weekly', label: '週間' },
          { id: 'monthly', label: '月間' },
          { id: 'alltime', label: '総合' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              selectedTab === tab.id
                ? 'bg-orange-500 text-white shadow-lg'
                : 'text-dark-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ユーザー統計 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-dark-800/50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Trophy className="w-5 h-5 text-orange-400" />
            <span className="text-sm text-dark-300">あなたの順位</span>
          </div>
          <div className="text-2xl font-bold text-white">#{userStats.rank}</div>
          <div className="text-xs text-dark-400">上位 {Math.round((userStats.rank / leaderboard.length) * 100)}%</div>
        </div>
        <div className="bg-dark-800/50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-green-400" />
            <span className="text-sm text-dark-300">予想精度</span>
          </div>
          <div className="text-2xl font-bold text-green-400">{userStats.accuracy}%</div>
          <div className="text-xs text-dark-400">{userStats.predictions}回予想</div>
        </div>
      </div>

      {/* ランキング一覧 */}
      <div className="space-y-3">
        {leaderboard.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-xl transition-all ${
              user.isCurrentUser
                ? 'bg-gradient-to-r from-primary-500/20 to-primary-600/20 border border-primary-500/30'
                : 'bg-dark-800/50 hover:bg-dark-800/70'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-8">
                {getRankIcon(index + 1)}
              </div>
              
              <div className="text-2xl">{user.avatar}</div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-white font-medium">{user.name}</span>
                  {user.level >= 20 && <Crown className="w-4 h-4 text-yellow-400" />}
                  <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor(user.level)} bg-dark-700`}>
                    Lv.{user.level}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm">
                  <span className="text-blue-400">{user.predictions}回予想</span>
                  <span className="text-green-400">精度 {user.accuracy}%</span>
                  {user.streak > 0 && (
                    <span className="text-orange-400">連続 {user.streak}回</span>
                  )}
                </div>
              </div>
              
              <div className="flex space-x-1">
                {user.badges.map((badge, badgeIndex) => {
                  const BadgeIcon = badges[badge].icon
                  return (
                    <div
                      key={badgeIndex}
                      className={`p-1 rounded-full bg-dark-700 ${badges[badge].color}`}
                      title={badges[badge].label}
                    >
                      <BadgeIcon className="w-4 h-4" />
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 統計サマリー */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{leaderboard.length}</div>
          <div className="text-xs text-dark-400">参加者</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-400">
            {Math.round(leaderboard.reduce((sum, user) => sum + user.accuracy, 0) / leaderboard.length)}%
          </div>
          <div className="text-xs text-dark-400">平均精度</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">
            {leaderboard.reduce((sum, user) => sum + user.predictions, 0).toLocaleString()}
          </div>
          <div className="text-xs text-dark-400">総予想数</div>
        </div>
      </div>
    </motion.div>
  )
}

export default Leaderboard
