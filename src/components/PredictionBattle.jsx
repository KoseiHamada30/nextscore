import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Target, Trophy, Clock, Users, Star, Award, TrendingUp } from 'lucide-react'

const PredictionContest = ({ matchData }) => {
  const [contests, setContests] = useState([
    {
      id: 1,
      title: '浦和 vs 名古屋 予想コンテスト',
      participants: 24,
      timeLeft: '2時間30分',
      difficulty: '中級',
      status: 'active',
      yourPrediction: null,
      yourEntry: false,
      topAccuracy: 95
    },
    {
      id: 2,
      title: 'J1リーグ スコア予想コンテスト',
      participants: 156,
      timeLeft: '1日5時間',
      difficulty: '上級',
      status: 'active',
      yourPrediction: '2-1',
      yourEntry: true,
      topAccuracy: 88
    },
    {
      id: 3,
      title: 'B1リーグ 勝敗予想コンテスト',
      participants: 89,
      timeLeft: '3時間15分',
      difficulty: '初級',
      status: 'active',
      yourPrediction: null,
      yourEntry: false,
      topAccuracy: 92
    }
  ])

  const [selectedContest, setSelectedContest] = useState(null)
  const [showContestModal, setShowContestModal] = useState(false)
  const [userStats, setUserStats] = useState({
    accuracy: 87,
    predictions: 15,
    streak: 3
  })

  const difficulties = {
    '初級': { color: 'text-green-400', bg: 'bg-green-500/20' },
    '中級': { color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    '上級': { color: 'text-red-400', bg: 'bg-red-500/20' }
  }

  const handleJoinContest = (contest) => {
    setSelectedContest(contest)
    setShowContestModal(true)
  }

  const handleSubmitPrediction = (prediction) => {
    if (!selectedContest) return

    setContests(prev => prev.map(contest => 
      contest.id === selectedContest.id 
        ? { ...contest, yourPrediction: prediction, yourEntry: true }
        : contest
    ))
    
    setShowContestModal(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-2xl p-6 border border-purple-500/20"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-purple-500/20 rounded-lg">
          <Trophy className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">予想コンテスト</h3>
          <p className="text-sm text-purple-300">みんなと予想精度を競おう！</p>
        </div>
      </div>

      {/* ユーザー情報 */}
      <div className="flex items-center justify-between mb-6 p-4 bg-dark-800/50 rounded-xl">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">🏆</div>
          <div>
            <div className="text-white font-medium">あなたの実績</div>
            <div className="text-sm text-dark-400">精度 {userStats.accuracy}% • 連続 {userStats.streak}回</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-blue-400 font-bold">{userStats.predictions}回</div>
          <div className="text-xs text-dark-400">予想数</div>
        </div>
      </div>

      {/* コンテスト一覧 */}
      <div className="space-y-4">
        {contests.map((contest) => (
          <motion.div
            key={contest.id}
            whileHover={{ scale: 1.02 }}
            className={`p-4 rounded-xl border-2 transition-all ${
              contest.yourEntry
                ? 'border-green-500/50 bg-green-500/10'
                : 'border-dark-600 bg-dark-800/50 hover:border-purple-400'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="text-white font-medium mb-1">{contest.title}</h4>
                <div className="flex items-center space-x-4 text-sm text-dark-400">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{contest.participants}人参加</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{contest.timeLeft}</span>
                  </div>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${difficulties[contest.difficulty].bg} ${difficulties[contest.difficulty].color}`}>
                {contest.difficulty}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div>
                  <div className="text-sm text-dark-400">最高精度</div>
                  <div className="text-green-400 font-bold">{contest.topAccuracy}%</div>
                </div>
                <div>
                  <div className="text-sm text-dark-400">参加者</div>
                  <div className="text-blue-400 font-bold">{contest.participants}人</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {contest.yourEntry ? (
                  <div className="flex items-center space-x-2">
                    <div className="text-sm text-green-400">参加済み</div>
                    <div className="text-sm text-white">予想: {contest.yourPrediction}</div>
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleJoinContest(contest)}
                    className="px-4 py-2 bg-purple-500 text-white rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors"
                  >
                    参加する
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* コンテスト参加モーダル */}
      <AnimatePresence>
        {showContestModal && selectedContest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setShowContestModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-dark-800 rounded-2xl p-6 max-w-md w-full mx-4 border border-purple-500/30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Trophy className="w-6 h-6 text-purple-400" />
                <h3 className="text-lg font-bold text-white">予想を入力</h3>
              </div>

              <div className="mb-6">
                <h4 className="text-white font-medium mb-2">{selectedContest.title}</h4>
                <div className="text-sm text-dark-400 mb-4">
                  参加者: {selectedContest.participants}人 • 最高精度: {selectedContest.topAccuracy}%
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="text-white font-medium">スコアを予想してください</h5>
                <div className="grid grid-cols-2 gap-3">
                  {['1-0', '2-0', '2-1', '3-1', '0-1', '0-2', '1-2', '1-3'].map((score) => (
                    <motion.button
                      key={score}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSubmitPrediction(score)}
                      className="p-3 bg-dark-700 text-white rounded-lg hover:bg-purple-500/20 hover:border-purple-500 border border-dark-600 transition-all"
                    >
                      {score}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowContestModal(false)}
                  className="flex-1 py-2 px-4 bg-dark-700 text-white rounded-lg hover:bg-dark-600 transition-colors"
                >
                  キャンセル
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 統計情報 */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{contests.length}</div>
          <div className="text-xs text-dark-400">開催中</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">
            {contests.reduce((sum, contest) => sum + contest.participants, 0)}
          </div>
          <div className="text-xs text-dark-400">参加者</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">
            {Math.round(contests.reduce((sum, contest) => sum + contest.topAccuracy, 0) / contests.length)}%
          </div>
          <div className="text-xs text-dark-400">平均精度</div>
        </div>
      </div>
    </motion.div>
  )
}

export default PredictionContest
