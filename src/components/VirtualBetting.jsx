import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Target, Trophy, TrendingUp, Users, Star, CheckCircle } from 'lucide-react'

const PredictionTracker = ({ matchData, onPrediction }) => {
  const [predictionHistory, setPredictionHistory] = useState([])
  const [showResult, setShowResult] = useState(false)
  const [userStats, setUserStats] = useState({
    totalPredictions: 15,
    correctPredictions: 13,
    accuracy: 87,
    streak: 3
  })

  const outcomes = [
    { id: 'home', label: 'ホーム勝利', confidence: 65, emoji: '🏠' },
    { id: 'draw', label: '引き分け', confidence: 20, emoji: '🤝' },
    { id: 'away', label: 'アウェイ勝利', confidence: 15, emoji: '✈️' }
  ]

  const [selectedOutcome, setSelectedOutcome] = useState('')
  const [confidence, setConfidence] = useState(50)

  const handlePrediction = () => {
    if (!selectedOutcome) return

    const outcome = outcomes.find(o => o.id === selectedOutcome)
    
    const newPrediction = {
      id: Date.now(),
      match: `${matchData.homeTeam.name} vs ${matchData.awayTeam.name}`,
      outcome: outcome.label,
      confidence: confidence,
      timestamp: new Date(),
      status: 'pending'
    }

    setPredictionHistory(prev => [newPrediction, ...prev])
    setShowResult(true)
    
    // 3秒後に結果を隠す
    setTimeout(() => setShowResult(false), 3000)
    
    if (onPrediction) onPrediction(newPrediction)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary-500/10 to-primary-600/10 rounded-2xl p-6 border border-primary-500/20"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-primary-500/20 rounded-lg">
          <Target className="w-6 h-6 text-primary-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">予想記録</h3>
          <p className="text-sm text-primary-300">あなたの予想を記録して精度を向上させよう！</p>
        </div>
      </div>

      {/* ユーザー統計 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-dark-800/50 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Target className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-dark-300">予想数</span>
          </div>
          <div className="text-xl font-bold text-blue-400">{userStats.totalPredictions}</div>
        </div>
        <div className="bg-dark-800/50 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-dark-300">的中率</span>
          </div>
          <div className="text-xl font-bold text-green-400">{userStats.accuracy}%</div>
        </div>
        <div className="bg-dark-800/50 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Star className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-dark-300">連続</span>
          </div>
          <div className="text-xl font-bold text-orange-400">{userStats.streak}回</div>
        </div>
      </div>

      {/* 予想選択 */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-white mb-3">結果を予想</label>
          <div className="grid grid-cols-3 gap-3">
            {outcomes.map((outcome) => (
              <motion.button
                key={outcome.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedOutcome(outcome.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedOutcome === outcome.id
                    ? 'border-primary-500 bg-primary-500/20'
                    : 'border-dark-600 bg-dark-800/50 hover:border-primary-400'
                }`}
              >
                <div className="text-2xl mb-2">{outcome.emoji}</div>
                <div className="text-sm font-medium text-white mb-1">{outcome.label}</div>
                <div className="text-xs text-primary-300">確信度 {outcome.confidence}%</div>
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-3">予想の確信度</label>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="10"
              max="100"
              value={confidence}
              onChange={(e) => setConfidence(parseInt(e.target.value))}
              className="flex-1 h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="text-white font-medium w-12 text-center">{confidence}%</div>
          </div>
          <div className="flex justify-between text-xs text-dark-400 mt-1">
            <span>低い</span>
            <span>高い</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePrediction}
          disabled={!selectedOutcome}
          className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {!selectedOutcome ? '予想を選択してください' : '予想を記録する！'}
        </motion.button>
      </div>

      {/* 予想記録結果 */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="mt-4 p-4 bg-green-500/20 border border-green-500/30 rounded-xl"
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-green-300 font-medium">予想記録完了！</span>
            </div>
            <p className="text-sm text-green-300 mt-1">
              試合終了後に結果を確認して精度を更新しましょう
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 最近の予想 */}
      {predictionHistory.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-white mb-3">最近の予想</h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {predictionHistory.slice(0, 3).map((prediction) => (
              <div key={prediction.id} className="flex items-center justify-between p-3 bg-dark-800/50 rounded-lg">
                <div>
                  <div className="text-sm text-white">{prediction.match}</div>
                  <div className="text-xs text-dark-400">{prediction.outcome}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-primary-300">{prediction.confidence}%</div>
                  <div className="text-xs text-dark-400">確信度</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default PredictionTracker
