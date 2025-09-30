import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '../components/Header'
import Navigation from '../components/Navigation'
import { Target, Trophy, TrendingUp, Calendar, Star, Users } from 'lucide-react'

const ResultsPage = () => {
  const [activeTab, setActiveTab] = useState('predictions')

  // 予想記録
  const predictionHistory = [
    {
      id: 1,
      sport: 'サッカー',
      league: 'J1リーグ',
      homeTeam: { name: '浦和レッズ', short: '浦和' },
      awayTeam: { name: '名古屋グランパス', short: '名古屋' },
      prediction: '浦和レッズ勝利',
      confidence: 85,
      matchDate: '2024年1月15日 19:00',
      status: 'pending',
      timestamp: '2024年1月14日 20:30'
    },
    {
      id: 2,
      sport: 'バスケットボール',
      league: 'B1リーグ',
      homeTeam: { name: '千葉ジェッツ', short: '千葉' },
      awayTeam: { name: '川崎ブレイブサンダース', short: '川崎' },
      prediction: '千葉ジェッツ勝利',
      confidence: 72,
      matchDate: '2024年1月16日 19:30',
      status: 'pending',
      timestamp: '2024年1月15日 18:45'
    },
    {
      id: 3,
      sport: 'サッカー',
      league: 'J2リーグ',
      homeTeam: { name: '横浜FC', short: '横浜FC' },
      awayTeam: { name: '京都サンガ', short: '京都' },
      prediction: '横浜FC勝利',
      confidence: 68,
      matchDate: '2024年1月17日 19:00',
      status: 'pending',
      timestamp: '2024年1月16日 21:15'
    },
    {
      id: 4,
      sport: 'サッカー',
      league: 'J1リーグ',
      homeTeam: { name: 'FC東京', short: 'FC東京' },
      awayTeam: { name: 'ガンバ大阪', short: 'G大阪' },
      prediction: 'FC東京勝利',
      confidence: 78,
      matchDate: '2024年1月10日 19:00',
      status: 'completed',
      timestamp: '2024年1月9日 22:00'
    },
    {
      id: 5,
      sport: 'バスケットボール',
      league: 'B1リーグ',
      homeTeam: { name: 'アルバルク東京', short: '東京' },
      awayTeam: { name: '琉球ゴールデンキングス', short: '琉球' },
      prediction: 'アルバルク東京勝利',
      confidence: 65,
      matchDate: '2024年1月8日 19:30',
      status: 'completed',
      timestamp: '2024年1月7日 19:20'
    }
  ]

  // コンテスト参加履歴
  const contestHistory = [
    {
      id: 1,
      title: '浦和 vs 名古屋 予想コンテスト',
      prediction: '浦和レッズ勝利',
      confidence: 85,
      participants: 24,
      yourRank: 3,
      topAccuracy: 95,
      contestDate: '2024年1月15日',
      status: 'active',
      timestamp: '2024年1月14日 20:30'
    },
    {
      id: 2,
      title: 'J1リーグ スコア予想コンテスト',
      prediction: '2-1',
      confidence: 70,
      participants: 156,
      yourRank: 12,
      topAccuracy: 88,
      contestDate: '2024年1月12日',
      status: 'completed',
      timestamp: '2024年1月11日 18:45'
    },
    {
      id: 3,
      title: 'B1リーグ 勝敗予想コンテスト',
      prediction: '千葉ジェッツ勝利',
      confidence: 72,
      participants: 89,
      yourRank: 8,
      topAccuracy: 92,
      contestDate: '2024年1月10日',
      status: 'completed',
      timestamp: '2024年1月9日 21:15'
    }
  ]

  const getDataByTab = () => {
    switch (activeTab) {
      case 'predictions':
        return predictionHistory
      case 'contests':
        return contestHistory
      default:
        return predictionHistory
    }
  }

  const getTotalStats = () => {
    const totalPredictions = predictionHistory.length
    const completedPredictions = predictionHistory.filter(p => p.status === 'completed').length
    const averageConfidence = predictionHistory.length > 0 
      ? (predictionHistory.reduce((sum, p) => sum + p.confidence, 0) / predictionHistory.length).toFixed(1)
      : 0
    const totalContests = contestHistory.length

    return { totalPredictions, completedPredictions, averageConfidence, totalContests }
  }

  const stats = getTotalStats()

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
            予想履歴
          </h1>
          <p className="text-dark-300 text-sm leading-relaxed">
            予想記録とコンテスト参加履歴を<br />
            確認できます
          </p>
        </div>

        {/* 統計カード */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-2xl p-4 border border-primary-500/30"
          >
            <div className="flex items-center space-x-3">
              <Target className="w-6 h-6 text-primary-400" />
              <div>
                <p className="text-2xl font-bold text-white">{stats.totalPredictions}</p>
                <p className="text-xs text-primary-300">予想数</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-2xl p-4 border border-green-500/30"
          >
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-2xl font-bold text-green-400">{stats.averageConfidence}%</p>
                <p className="text-xs text-green-300">平均確信度</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* タブナビゲーション */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="px-4 mb-6"
      >
        <div className="flex space-x-1 bg-dark-800 rounded-xl p-1">
          {[
            { key: 'predictions', label: '予想記録', count: predictionHistory.length, icon: Target },
            { key: 'contests', label: 'コンテスト', count: contestHistory.length, icon: Trophy }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                  activeTab === tab.key
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'text-dark-400 hover:text-white hover:bg-dark-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className="ml-1 text-xs opacity-75">({tab.count})</span>
              </button>
            )
          })}
        </div>
      </motion.section>

      {/* 履歴リスト */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="px-4 space-y-4"
      >
        {getDataByTab().map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-dark-800 rounded-2xl p-4 border border-dark-700"
          >
            {activeTab === 'predictions' ? (
              // 予想記録の表示
              <>
                {/* ヘッダー */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      item.sport === 'サッカー' 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : 'bg-orange-500/20 text-orange-400'
                    }`}>
                      {item.sport}
                    </span>
                    <span className="text-xs text-dark-400">{item.league}</span>
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-semibold ${
                    item.status === 'pending' 
                      ? 'bg-yellow-500/20 text-yellow-400' 
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    <span>{item.status === 'pending' ? '予想中' : '完了'}</span>
                  </div>
                </div>

                {/* チーム対戦 */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{item.homeTeam.short}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{item.homeTeam.name}</h3>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-bold text-white">VS</div>
                    <div className="text-xs text-dark-400">予想</div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div>
                      <h3 className="font-semibold text-white text-right">{item.awayTeam.name}</h3>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{item.awayTeam.short}</span>
                    </div>
                  </div>
                </div>

                {/* 予想情報 */}
                <div className="bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-xl p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">予想: {item.prediction}</p>
                      <p className="text-xs text-primary-300">確信度: {item.confidence}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">記録日時</p>
                      <p className="text-xs text-dark-400">{item.timestamp}</p>
                    </div>
                  </div>
                </div>

                {/* 試合情報 */}
                <div className="flex items-center justify-between text-xs text-dark-400">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>試合日: {item.matchDate}</span>
                  </div>
                </div>
              </>
            ) : (
              // コンテスト履歴の表示
              <>
                {/* ヘッダー */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-semibold text-white">{item.title}</span>
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-semibold ${
                    item.status === 'active' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    <span>{item.status === 'active' ? '開催中' : '終了'}</span>
                  </div>
                </div>

                {/* 予想情報 */}
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">あなたの予想: {item.prediction}</p>
                      <p className="text-xs text-purple-300">確信度: {item.confidence}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">順位: #{item.yourRank}</p>
                      <p className="text-xs text-dark-400">参加者: {item.participants}人</p>
                    </div>
                  </div>
                </div>

                {/* コンテスト情報 */}
                <div className="flex items-center justify-between text-xs text-dark-400">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>コンテスト日: {item.contestDate}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>最高精度: {item.topAccuracy}%</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </motion.section>

      <Navigation />
    </div>
  )
}

export default ResultsPage
