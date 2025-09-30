import { motion } from 'framer-motion'
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Navigation from '../components/Navigation'
import PredictionTracker from '../components/PredictionTracker'
import CommunityComments from '../components/CommunityComments'
import PredictionContest from '../components/PredictionContest'
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Tv, 
  Users, 
  TrendingUp, 
  Target,
  Heart,
  Activity,
  Shield,
  Zap,
  DollarSign
} from 'lucide-react'

const MatchPredictionPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [betAmount, setBetAmount] = useState(1)
  const [activeLineupTab, setActiveLineupTab] = useState('home') // State for lineup tab

  // サンプルデータ
  const matchData = {
    id: 1,
    sport: 'サッカー',
    league: 'J1リーグ',
    homeTeam: { 
      name: '浦和レッズ', 
      short: '浦和', 
      record: '15勝5敗5分',
      logo: '🔴',
      form: ['W', 'W', 'D', 'W', 'L'],
      injuries: ['DF 田中太郎 (膝)', 'MF 佐藤次郎 (足首)']
    },
    awayTeam: { 
      name: '名古屋グランパス', 
      short: '名古屋', 
      record: '12勝8敗5分',
      logo: '🔵',
      form: ['L', 'D', 'L', 'W', 'L'],
      injuries: ['FW 鈴木三郎 (太もも)']
    },
    hook: '不調の名古屋、ホーム浦和に付け入る隙無し！2-0で浦和の勝利、一択！！',
    date: '2024年1月15日 19:00',
    venue: '埼玉スタジアム2002',
    broadcast: 'DAZN',
    prediction: {
      score: '2-0',
      winner: '浦和レッズ',
      confidence: 87,
      odds: 2.50,
      reasoning: '浦和の圧倒的ホーム力と名古屋の不調が重なり、浦和の完勝が予想されます。'
    },
    aiPreview: '浦和は今季ホームで圧倒的な強さを見せており、名古屋はアウェイでの成績が振るわない。浦和の攻撃陣が名古屋の守備を崩し、2-0での勝利が濃厚。',
    lineup: {
      home: ['GK 西川周作', 'DF 岩波拓也', 'DF 犬飼智也', 'DF 酒井宏樹', 'DF 関根貴大', 'MF 柴戸海', 'MF 伊藤敦樹', 'MF 松尾佑介', 'FW アレクサンダー・ショルツ', 'FW カスパー・ユンカー', 'FW 大久保智明'],
      away: ['GK ランゲラック', 'DF 中谷進之介', 'DF 木本恭生', 'DF 丸山祐市', 'DF 吉田豊', 'MF 和泉竜司', 'MF 稲垣祥', 'MF 相馬勇紀', 'FW マテウス', 'FW 永井謙佑', 'FW 金崎夢生']
    },
    headToHead: [
      { date: '2023/8/12', home: '浦和', away: '名古屋', score: '2-1', winner: '浦和' },
      { date: '2023/4/15', home: '名古屋', away: '浦和', score: '1-1', winner: '引き分け' },
      { date: '2022/11/5', home: '浦和', away: '名古屋', score: '3-0', winner: '浦和' }
    ],
    fanVote: {
      home: 68,
      away: 23,
      draw: 9,
      total: 1542
    }
  }

  const handleVote = (team) => {
    setSelectedTeam(team)
    // 実際のアプリではここでAPIを呼び出す
  }

  // ベット計算
  const calculateBet = () => {
    const baseAmount = 200 // 1口200円
    const totalCost = betAmount * baseAmount
    const potentialWin = totalCost * matchData.prediction.odds
    const expectedValue = potentialWin * (matchData.prediction.confidence / 100)
    
    return {
      totalCost,
      potentialWin: Math.round(potentialWin),
      expectedValue: Math.round(expectedValue)
    }
  }

  const betCalculation = calculateBet()

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      {/* 戻るボタン */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        onClick={() => navigate('/')}
        className="absolute top-20 left-4 z-10 p-2 bg-dark-800/80 backdrop-blur-md rounded-lg border border-dark-700"
      >
        <ArrowLeft className="w-5 h-5 text-white" />
      </motion.button>

      {/* 試合基本情報 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="px-4 pt-6"
      >
        <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
          {/* スポーツ種別 */}
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">
              {matchData.sport}
            </span>
            <span className="text-xs text-dark-400">{matchData.league}</span>
          </div>

          {/* チーム対戦 */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-center">
              <div className="text-4xl mb-2">{matchData.homeTeam.logo}</div>
              <h2 className="font-bold text-white">{matchData.homeTeam.name}</h2>
              <p className="text-xs text-dark-400">{matchData.homeTeam.record}</p>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">VS</div>
              <div className="text-xs text-dark-400">予想</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl mb-2">{matchData.awayTeam.logo}</div>
              <h2 className="font-bold text-white">{matchData.awayTeam.name}</h2>
              <p className="text-xs text-dark-400">{matchData.awayTeam.record}</p>
            </div>
          </div>

          {/* フック */}
          <div className="bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-xl p-4 mb-4">
            <p className="text-sm font-semibold text-white leading-relaxed">
              {matchData.hook}
            </p>
          </div>

          {/* 試合情報 */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs text-dark-400">
              <Calendar className="w-4 h-4" />
              <span>{matchData.date}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-dark-400">
              <MapPin className="w-4 h-4" />
              <span>{matchData.venue}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-dark-400">
              <Tv className="w-4 h-4" />
              <span>{matchData.broadcast}</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 予想結果 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="px-4 py-4"
      >
        <div className="bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-2xl p-6 border border-primary-500/30">
          <div className="flex items-center space-x-3 mb-4">
            <Target className="w-6 h-6 text-primary-400" />
            <h3 className="text-lg font-bold text-white">予想結果</h3>
          </div>
          
          <div className="text-center mb-4">
            <div className="text-4xl font-bold text-white mb-2">{matchData.prediction.score}</div>
            <div className="text-lg font-semibold text-primary-300">{matchData.prediction.winner}の勝利</div>
            <div className="flex items-center justify-center space-x-2 mt-2">
              <TrendingUp className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-300">的中率 {matchData.prediction.confidence}%</span>
            </div>
          </div>
          
          <p className="text-sm text-white/80 leading-relaxed">
            {matchData.prediction.reasoning}
          </p>
        </div>
      </motion.section>

      {/* ベット計算機 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="px-4 py-4"
      >
        <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-2xl p-6 border border-green-500/30">
          <div className="flex items-center space-x-3 mb-6">
            <DollarSign className="w-6 h-6 text-green-400" />
            <h3 className="text-lg font-bold text-white">ベット計算機</h3>
          </div>
          
          <div className="space-y-6">
            {/* オッズ表示 */}
            <div className="bg-dark-800/50 rounded-xl p-4 border border-green-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/80">予想オッズ</span>
                <span className="text-2xl font-bold text-green-400">{matchData.prediction.odds || 2.50}</span>
              </div>
              <p className="text-xs text-green-300">的中した場合の配当倍率</p>
            </div>

            {/* 口数入力 - 改善されたデザイン */}
            <div className="bg-dark-800/50 rounded-xl p-4 border border-green-500/20">
              <label className="block text-sm font-medium text-white mb-3">
                購入口数を選択してください
              </label>
              
              {/* クイック選択ボタン */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[1, 5, 10, 20].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setBetAmount(amount)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      betAmount === amount
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'bg-dark-700 text-white/80 hover:bg-dark-600 hover:text-white'
                    }`}
                  >
                    {amount}口
                  </button>
                ))}
              </div>

              {/* カスタム入力 */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setBetAmount(Math.max(1, betAmount - 1))}
                  className="w-10 h-10 bg-dark-700 hover:bg-dark-600 rounded-lg flex items-center justify-center text-white font-bold transition-colors"
                >
                  -
                </button>
                <div className="flex-1 bg-dark-700 border border-dark-600 rounded-lg px-4 py-3 text-center">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={betAmount}
                    onChange={(e) => setBetAmount(parseInt(e.target.value) || 1)}
                    className="w-full bg-transparent text-white text-lg font-bold text-center focus:outline-none"
                    placeholder="1"
                  />
                  <div className="text-xs text-white/60 mt-1">口</div>
                </div>
                <button
                  onClick={() => setBetAmount(Math.min(100, betAmount + 1))}
                  className="w-10 h-10 bg-dark-700 hover:bg-dark-600 rounded-lg flex items-center justify-center text-white font-bold transition-colors"
                >
                  +
                </button>
              </div>

              {/* 合計金額表示 */}
              <div className="mt-4 p-3 bg-green-500/10 rounded-lg border border-green-500/30">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-300">合計購入金額</span>
                  <span className="text-lg font-bold text-green-400">
                    ¥{betCalculation.totalCost.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-green-300/80 mt-1">
                  1口 = ¥200 × {betAmount}口
                </p>
              </div>
            </div>

            {/* 当選金額計算結果 - より目立つデザイン */}
            <div className="bg-gradient-to-br from-green-600/40 to-green-700/40 rounded-xl p-6 border-2 border-green-500/60">
              <div className="text-center">
                <div className="text-xs text-green-300 mb-2">1等当選時の期待金額</div>
                <div className="text-3xl font-bold text-white mb-2">
                  ¥<span className="text-green-400">{betCalculation.potentialWin.toLocaleString()}</span>
                </div>
                <div className="text-sm text-green-300 mb-3">
                  オッズ {matchData.prediction.odds || 2.50} × 購入金額 ¥{betCalculation.totalCost.toLocaleString()}
                </div>
                <div className="flex items-center justify-center space-x-4 text-xs">
                  <div className="flex items-center space-x-1">
                    <span className="text-white/60">的中率:</span>
                    <span className="text-yellow-400 font-semibold">{matchData.prediction.confidence}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-white/60">期待値:</span>
                    <span className="text-blue-400 font-semibold">¥{betCalculation.expectedValue.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ベットボタン - より目立つデザイン */}
            <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95">
              <div className="flex items-center justify-center space-x-2">
                <DollarSign className="w-5 h-5" />
                <span>この予想でベットする</span>
              </div>
              <div className="text-xs text-green-200 mt-1">
                購入金額: ¥{betCalculation.totalCost.toLocaleString()}
              </div>
            </button>
          </div>
        </div>
      </motion.section>

      {/* AI試合プレビュー */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="px-4 py-4"
      >
        <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
          <div className="flex items-center space-x-3 mb-4">
            <Zap className="w-6 h-6 text-yellow-400" />
            <h3 className="text-lg font-bold text-white">AI試合プレビュー</h3>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">
            {matchData.aiPreview}
          </p>
        </div>
      </motion.section>

      {/* スタメン予想 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="px-4 py-4"
      >
        <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
          <h3 className="text-lg font-bold text-white mb-4">スタメン予想</h3>
          
          {/* タブナビゲーション */}
          <div className="flex space-x-1 bg-dark-700 rounded-xl p-1 mb-4">
            <button
              onClick={() => setActiveLineupTab('home')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeLineupTab === 'home'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'text-dark-400 hover:text-white'
              }`}
            >
              ホーム
            </button>
            <button
              onClick={() => setActiveLineupTab('away')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeLineupTab === 'away'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'text-dark-400 hover:text-white'
              }`}
            >
              アウェイ
            </button>
          </div>
          
          {/* タブコンテンツ */}
          <div className="space-y-4">
            {activeLineupTab === 'home' ? (
              <div>
                <h4 className="font-semibold text-primary-400 mb-2">{matchData.homeTeam.name}</h4>
                <div className="grid grid-cols-1 gap-1">
                  {matchData.lineup.home.map((player, index) => (
                    <div key={index} className="text-sm text-white/80 py-1">
                      {player}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <h4 className="font-semibold text-secondary-400 mb-2">{matchData.awayTeam.name}</h4>
                <div className="grid grid-cols-1 gap-1">
                  {matchData.lineup.away.map((player, index) => (
                    <div key={index} className="text-sm text-white/80 py-1">
                      {player}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {/* 過去の対戦成績 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="px-4 py-4"
      >
        <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
          <h3 className="text-lg font-bold text-white mb-4">過去の対戦成績</h3>
          
          <div className="space-y-3">
            {matchData.headToHead.map((match, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                <div className="text-sm text-white/80">{match.date}</div>
                <div className="text-sm text-white">
                  {match.home} {match.score} {match.away}
                </div>
                <div className={`text-xs px-2 py-1 rounded ${
                  match.winner === '浦和' ? 'bg-primary-500/20 text-primary-400' :
                  match.winner === '名古屋' ? 'bg-secondary-500/20 text-secondary-400' :
                  'bg-dark-600 text-dark-300'
                }`}>
                  {match.winner}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 過去5戦の結果 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="px-4 py-4"
      >
        <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
          <h3 className="text-lg font-bold text-white mb-4">過去5戦の結果</h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-primary-400 mb-2">{matchData.homeTeam.name}</h4>
              <div className="flex space-x-2">
                {matchData.homeTeam.form.map((result, index) => (
                  <div key={index} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    result === 'W' ? 'bg-green-500 text-white' :
                    result === 'D' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}>
                    {result}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-secondary-400 mb-2">{matchData.awayTeam.name}</h4>
              <div className="flex space-x-2">
                {matchData.awayTeam.form.map((result, index) => (
                  <div key={index} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    result === 'W' ? 'bg-green-500 text-white' :
                    result === 'D' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}>
                    {result}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* けが情報 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="px-4 py-4"
      >
        <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
          <div className="flex items-center space-x-3 mb-4">
            <Heart className="w-6 h-6 text-red-400" />
            <h3 className="text-lg font-bold text-white">けが情報</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-primary-400 mb-2">{matchData.homeTeam.name}</h4>
              <div className="space-y-1">
                {matchData.homeTeam.injuries.map((injury, index) => (
                  <div key={index} className="text-sm text-red-400 py-1">
                    {injury}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-secondary-400 mb-2">{matchData.awayTeam.name}</h4>
              <div className="space-y-1">
                {matchData.awayTeam.injuries.map((injury, index) => (
                  <div key={index} className="text-sm text-red-400 py-1">
                    {injury}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ファン投票 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="px-4 py-4"
      >
        <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-bold text-white">ファン投票</h3>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-3">
              <button
                onClick={() => handleVote('home')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedTeam === 'home'
                    ? 'border-primary-500 bg-primary-500/20'
                    : 'border-dark-600 bg-dark-700 hover:border-primary-500/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{matchData.homeTeam.logo}</div>
                    <span className="font-semibold text-white">{matchData.homeTeam.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-white">{matchData.fanVote.home}%</div>
                    <div className="text-xs text-dark-400">{Math.round(matchData.fanVote.total * matchData.fanVote.home / 100)}票</div>
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => handleVote('away')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedTeam === 'away'
                    ? 'border-secondary-500 bg-secondary-500/20'
                    : 'border-dark-600 bg-dark-700 hover:border-secondary-500/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{matchData.awayTeam.logo}</div>
                    <span className="font-semibold text-white">{matchData.awayTeam.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-white">{matchData.fanVote.away}%</div>
                    <div className="text-xs text-dark-400">{Math.round(matchData.fanVote.total * matchData.fanVote.away / 100)}票</div>
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => handleVote('draw')}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedTeam === 'draw'
                    ? 'border-yellow-500 bg-yellow-500/20'
                    : 'border-dark-600 bg-dark-700 hover:border-yellow-500/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">⚖️</div>
                    <span className="font-semibold text-white">引き分け</span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-white">{matchData.fanVote.draw}%</div>
                    <div className="text-xs text-dark-400">{Math.round(matchData.fanVote.total * matchData.fanVote.draw / 100)}票</div>
                  </div>
                </div>
              </button>
            </div>
            
            <div className="text-center text-xs text-dark-400">
              総投票数: {matchData.fanVote.total}票
            </div>
          </div>
        </div>
      </motion.section>

      {/* バーチャルベッティング */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="px-4 py-6"
      >
        <PredictionTracker matchData={matchData} />
      </motion.section>

      {/* 予想バトル */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="px-4 py-6"
      >
        <PredictionContest matchData={matchData} />
      </motion.section>

      {/* コミュニティコメント */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="px-4 py-6"
      >
        <CommunityComments matchId={id} />
      </motion.section>

      <Navigation />
    </div>
  )
}

export default MatchPredictionPage



