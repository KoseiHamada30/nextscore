import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Heart, ThumbsUp, User, Send, Crown, Star } from 'lucide-react'

const CommunityComments = ({ matchId }) => {
  const [comments, setComments] = useState([
    {
      id: 1,
      user: 'サッカーマスター',
      avatar: '⚽',
      message: '浦和のホーム力は圧倒的！名古屋の不調も重なって2-0で浦和勝利は確実だと思います！',
      likes: 24,
      timestamp: '2分前',
      isExpert: true,
      prediction: '浦和勝利',
      confidence: 95
    },
    {
      id: 2,
      user: 'バスケット愛好家',
      avatar: '🏀',
      message: 'でも名古屋も最近調子が上がってきてるから、意外と接戦になるかも？',
      likes: 8,
      timestamp: '5分前',
      isExpert: false,
      prediction: '引き分け',
      confidence: 60
    },
    {
      id: 3,
      user: 'データ分析師',
      avatar: '📊',
      message: '過去5戦のデータを見ると、浦和のホームでの勝率は87%です。統計的にも浦和優勢ですね。',
      likes: 31,
      timestamp: '8分前',
      isExpert: true,
      prediction: '浦和勝利',
      confidence: 88
    }
  ])
  
  const [newComment, setNewComment] = useState('')
  const [userInfo, setUserInfo] = useState({
    name: 'あなた',
    avatar: '👤',
    level: 5,
    points: 1250
  })

  const handleSubmitComment = () => {
    if (!newComment.trim()) return

    const comment = {
      id: Date.now(),
      user: userInfo.name,
      avatar: userInfo.avatar,
      message: newComment,
      likes: 0,
      timestamp: '今',
      isExpert: userInfo.level >= 10,
      prediction: '未選択',
      confidence: 0
    }

    setComments(prev => [comment, ...prev])
    setNewComment('')
  }

  const handleLike = (commentId) => {
    setComments(prev => prev.map(comment => 
      comment.id === commentId 
        ? { ...comment, likes: comment.likes + 1 }
        : comment
    ))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-secondary-500/10 to-secondary-600/10 rounded-2xl p-6 border border-secondary-500/20"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-secondary-500/20 rounded-lg">
          <MessageCircle className="w-6 h-6 text-secondary-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">コミュニティ</h3>
          <p className="text-sm text-secondary-300">みんなの予想をチェックしよう！</p>
        </div>
      </div>

      {/* ユーザー情報 */}
      <div className="flex items-center space-x-3 mb-6 p-4 bg-dark-800/50 rounded-xl">
        <div className="text-2xl">{userInfo.avatar}</div>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="text-white font-medium">{userInfo.name}</span>
            {userInfo.level >= 10 && <Crown className="w-4 h-4 text-yellow-400" />}
            <span className="text-xs bg-primary-500/20 text-primary-300 px-2 py-1 rounded-full">
              Lv.{userInfo.level}
            </span>
          </div>
          <div className="text-sm text-dark-400">{userInfo.points}ポイント</div>
        </div>
      </div>

      {/* コメント入力 */}
      <div className="mb-6">
        <div className="flex space-x-3">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="あなたの予想をコメントしよう..."
            className="flex-1 px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder-dark-400 focus:border-secondary-500 focus:outline-none"
            onKeyPress={(e) => e.key === 'Enter' && handleSubmitComment()}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmitComment}
            className="px-4 py-3 bg-secondary-500 text-white rounded-xl hover:bg-secondary-600 transition-colors"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* コメント一覧 */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-dark-800/50 rounded-xl p-4"
            >
              <div className="flex items-start space-x-3">
                <div className="text-2xl">{comment.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-white font-medium">{comment.user}</span>
                    {comment.isExpert && (
                      <div className="flex items-center space-x-1">
                        <Crown className="w-4 h-4 text-yellow-400" />
                        <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full">
                          エキスパート
                        </span>
                      </div>
                    )}
                    <span className="text-xs text-dark-400">{comment.timestamp}</span>
                  </div>
                  
                  <p className="text-white mb-3 leading-relaxed">{comment.message}</p>
                  
                  {comment.prediction !== '未選択' && (
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-dark-400">予想:</span>
                        <span className="text-sm font-medium text-primary-300">{comment.prediction}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-dark-400">確信度:</span>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(comment.confidence / 20) 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-dark-600'
                              }`}
                            />
                          ))}
                          <span className="text-xs text-dark-400">{comment.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleLike(comment.id)}
                      className="flex items-center space-x-1 text-dark-400 hover:text-red-400 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{comment.likes}</span>
                    </motion.button>
                    <button className="flex items-center space-x-1 text-dark-400 hover:text-blue-400 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm">返信</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 統計情報 */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{comments.length}</div>
          <div className="text-xs text-dark-400">コメント</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-400">
            {comments.filter(c => c.isExpert).length}
          </div>
          <div className="text-xs text-dark-400">エキスパート</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-secondary-400">
            {comments.reduce((sum, c) => sum + c.likes, 0)}
          </div>
          <div className="text-xs text-dark-400">いいね</div>
        </div>
      </div>
    </motion.div>
  )
}

export default CommunityComments

