import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Star, Target, Zap, Crown, Medal, Award, Flame } from 'lucide-react'

const Achievements = () => {
  const [achievements, setAchievements] = useState([
    {
      id: 1,
      title: '初回予想者',
      description: '初めての予想を記録',
      icon: Star,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500/30',
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      rarity: 'common',
      points: 10
    },
    {
      id: 2,
      title: '予想の継続者',
      description: '10回の予想を記録',
      icon: Target,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/30',
      unlocked: true,
      progress: 15,
      maxProgress: 10,
      rarity: 'common',
      points: 25
    },
    {
      id: 3,
      title: '高精度予想者',
      description: '予想精度80%以上を達成',
      icon: Trophy,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/30',
      unlocked: true,
      progress: 87,
      maxProgress: 80,
      rarity: 'rare',
      points: 50
    },
    {
      id: 4,
      title: 'コミュニティリーダー',
      description: 'コメント50回投稿',
      icon: Crown,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-500/30',
      unlocked: false,
      progress: 23,
      maxProgress: 50,
      rarity: 'epic',
      points: 100
    },
    {
      id: 5,
      title: '予想マスター',
      description: '50回の予想を記録',
      icon: Medal,
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500/30',
      unlocked: false,
      progress: 15,
      maxProgress: 50,
      rarity: 'epic',
      points: 150
    },
    {
      id: 6,
      title: '連続的中者',
      description: '5回連続で的中',
      icon: Zap,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/20',
      borderColor: 'border-orange-500/30',
      unlocked: false,
      progress: 3,
      maxProgress: 5,
      rarity: 'legendary',
      points: 200
    }
  ])

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [userStats, setUserStats] = useState({
    totalPoints: 85,
    unlockedCount: 3,
    totalCount: 6,
    level: 5
  })

  const categories = [
    { id: 'all', label: 'すべて', count: achievements.length },
    { id: 'unlocked', label: '獲得済み', count: achievements.filter(a => a.unlocked).length },
    { id: 'locked', label: '未獲得', count: achievements.filter(a => !a.unlocked).length }
  ]

  const rarities = {
    common: { label: 'コモン', color: 'text-gray-400' },
    rare: { label: 'レア', color: 'text-blue-400' },
    epic: { label: 'エピック', color: 'text-purple-400' },
    legendary: { label: 'レジェンダリー', color: 'text-orange-400' }
  }

  const filteredAchievements = achievements.filter(achievement => {
    if (selectedCategory === 'unlocked') return achievement.unlocked
    if (selectedCategory === 'locked') return !achievement.unlocked
    return true
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 rounded-2xl p-6 border border-yellow-500/20"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-yellow-500/20 rounded-lg">
          <Award className="w-6 h-6 text-yellow-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">アチーブメント</h3>
          <p className="text-sm text-yellow-300">実績を集めてレベルアップ！</p>
        </div>
      </div>

      {/* ユーザー統計 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-dark-800/50 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-dark-300">獲得済み</span>
          </div>
          <div className="text-2xl font-bold text-white">{userStats.unlockedCount}</div>
          <div className="text-xs text-dark-400">/{userStats.totalCount}</div>
        </div>
        <div className="bg-dark-800/50 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Trophy className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-dark-300">ポイント</span>
          </div>
          <div className="text-2xl font-bold text-orange-400">{userStats.totalPoints}</div>
          <div className="text-xs text-dark-400">獲得済み</div>
        </div>
        <div className="bg-dark-800/50 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Medal className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-dark-300">レベル</span>
          </div>
          <div className="text-2xl font-bold text-purple-400">Lv.{userStats.level}</div>
          <div className="text-xs text-dark-400">次まで 15pt</div>
        </div>
      </div>

      {/* カテゴリタブ */}
      <div className="flex space-x-1 bg-dark-800 rounded-xl p-1 mb-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              selectedCategory === category.id
                ? 'bg-yellow-500 text-white shadow-lg'
                : 'text-dark-400 hover:text-white'
            }`}
          >
            {category.label} ({category.count})
          </button>
        ))}
      </div>

      {/* アチーブメント一覧 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence>
          {filteredAchievements.map((achievement, index) => {
            const IconComponent = achievement.icon
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border-2 transition-all ${
                  achievement.unlocked
                    ? `${achievement.bgColor} ${achievement.borderColor}`
                    : 'bg-dark-800/50 border-dark-600 opacity-60'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl ${achievement.bgColor}`}>
                    <IconComponent className={`w-6 h-6 ${achievement.color}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className={`font-bold ${achievement.unlocked ? 'text-white' : 'text-dark-400'}`}>
                        {achievement.title}
                      </h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${rarities[achievement.rarity].color} bg-dark-700`}>
                        {rarities[achievement.rarity].label}
                      </span>
                    </div>
                    
                    <p className={`text-sm mb-3 ${achievement.unlocked ? 'text-dark-300' : 'text-dark-500'}`}>
                      {achievement.description}
                    </p>
                    
                    {!achievement.unlocked && achievement.progress < achievement.maxProgress && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs text-dark-400 mb-1">
                          <span>進捗</span>
                          <span>{achievement.progress}/{achievement.maxProgress}</span>
                        </div>
                        <div className="w-full bg-dark-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-yellow-500 to-yellow-400 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-yellow-400 font-medium">{achievement.points}pt</span>
                      </div>
                      {achievement.unlocked && (
                        <div className="flex items-center space-x-1 text-green-400">
                          <Trophy className="w-4 h-4" />
                          <span className="text-sm font-medium">獲得済み</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* 次のアチーブメント */}
      <div className="mt-6 p-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl border border-yellow-500/20">
        <div className="flex items-center space-x-3 mb-2">
          <Target className="w-5 h-5 text-yellow-400" />
          <h4 className="text-white font-medium">次の目標</h4>
        </div>
        <p className="text-sm text-dark-300 mb-2">
          コミュニティリーダー: コメント50回投稿
        </p>
        <div className="flex items-center justify-between text-xs text-dark-400 mb-1">
          <span>進捗</span>
          <span>23/50</span>
        </div>
        <div className="w-full bg-dark-700 rounded-full h-2">
          <div className="bg-gradient-to-r from-yellow-500 to-orange-400 h-2 rounded-full w-[46%]" />
        </div>
      </div>
    </motion.div>
  )
}

export default Achievements
