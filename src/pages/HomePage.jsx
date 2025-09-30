import { motion } from 'framer-motion'
import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import Navigation from '../components/Navigation'
import MatchCard from '../components/MatchCard'
import { TrendingUp, Target, Users, Award, ChevronDown, Filter } from 'lucide-react'

const HomePage = () => {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [sportFilter, setSportFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [showSportDropdown, setShowSportDropdown] = useState(false)
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  // ドロップダウン外クリックで閉じる
  const handleClickOutside = (event) => {
    if (!event.target.closest('.dropdown-container')) {
      setShowSportDropdown(false)
      setShowSortDropdown(false)
    }
  }

  // コンポーネントマウント時にイベントリスナー追加
  useEffect(() => {
    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [])

  // サンプルデータ
  const upcomingMatches = [
    {
      id: 1,
      sport: 'サッカー',
      league: 'J1リーグ',
      homeTeam: { name: '浦和レッズ', short: '浦和', record: '15勝5敗5分' },
      awayTeam: { name: '名古屋グランパス', short: '名古屋', record: '12勝8敗5分' },
      hook: '不調の名古屋、ホーム浦和に付け入る隙無し！2-0で浦和の勝利、一択！！',
      date: '2024年1月15日 19:00',
      venue: '埼玉スタジアム2002',
      broadcast: 'DAZN'
    },
    {
      id: 2,
      sport: 'バスケットボール',
      league: 'B1リーグ',
      homeTeam: { name: '千葉ジェッツ', short: '千葉', record: '18勝7敗' },
      awayTeam: { name: '川崎ブレイブサンダース', short: '川崎', record: '16勝9敗' },
      hook: '千葉の圧倒的ホーム力！川崎の連勝を止める85-78で千葉勝利！',
      date: '2024年1月16日 19:30',
      venue: '千葉ポートアリーナ',
      broadcast: 'BリーグTV'
    },
    {
      id: 3,
      sport: 'サッカー',
      league: 'J2リーグ',
      homeTeam: { name: '横浜FC', short: '横浜FC', record: '20勝3敗2分' },
      awayTeam: { name: '京都サンガ', short: '京都', record: '15勝8敗2分' },
      hook: '昇格争い激化！横浜FCの圧倒的攻撃力で3-1勝利確定！',
      date: '2024年1月17日 19:00',
      venue: 'ニッパツ三ツ沢球技場',
      broadcast: 'DAZN'
    }
  ]

  const liveMatches = [
    {
      id: 4,
      sport: 'サッカー',
      league: 'J1リーグ',
      homeTeam: { name: 'FC東京', short: 'FC東京', record: '14勝6敗5分' },
      awayTeam: { name: 'ガンバ大阪', short: 'G大阪', record: '13勝7敗5分' },
      hook: '激戦続く！FC東京の粘りで1-1ドロー、後半に決着か！',
      date: '2024年1月15日 20:00',
      venue: '味の素スタジアム',
      broadcast: 'DAZN'
    }
  ]

  const completedMatches = [
    {
      id: 5,
      sport: 'バスケットボール',
      league: 'B1リーグ',
      homeTeam: { name: 'アルバルク東京', short: '東京', record: '19勝6敗' },
      awayTeam: { name: '琉球ゴールデンキングス', short: '琉球', record: '17勝8敗' },
      hook: '東京の圧勝！琉球を完封し92-75で勝利！',
      date: '2024年1月14日 19:30',
      venue: '有明コロシアム',
      broadcast: 'BリーグTV'
    }
  ]

  const getMatchesByTab = () => {
    let matches
    switch (activeTab) {
      case 'upcoming':
        matches = upcomingMatches
        break
      case 'live':
        matches = liveMatches
        break
      case 'completed':
        matches = completedMatches
        break
      default:
        matches = upcomingMatches
    }

    // スポーツフィルター適用
    if (sportFilter !== 'all') {
      matches = matches.filter(match => match.sport === sportFilter)
    }

    // ソート適用
    matches = [...matches].sort((a, b) => {
      switch (sortBy) {
        case 'date':
          // 日付順（早い順）
          const dateA = new Date(a.date.replace('年', '/').replace('月', '/').replace('日', ''))
          const dateB = new Date(b.date.replace('年', '/').replace('月', '/').replace('日', ''))
          return dateA - dateB
        case 'league':
          // リーグ順（J1 > J2 > J3 > B1 > B2 > B3）
          const leagueOrder = {
            'J1リーグ': 1, 'J2リーグ': 2, 'J3リーグ': 3,
            'B1リーグ': 4, 'B2リーグ': 5, 'B3リーグ': 6
          }
          return (leagueOrder[a.league] || 999) - (leagueOrder[b.league] || 999)
        case 'sport':
          // スポーツ順（サッカー > バスケットボール）
          const sportOrder = { 'サッカー': 1, 'バスケットボール': 2 }
          return (sportOrder[a.sport] || 999) - (sportOrder[b.sport] || 999)
        default:
          return 0
      }
    })

    return matches
  }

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
        <div className="text-center mb-12">
          <h1 className="text-6xl font-display font-bold gradient-text mb-6">
            Next Score
          </h1>
          <p className="text-dark-300 text-lg leading-relaxed max-w-md mx-auto">
            スポーツファンのための<br />
            最高の予想サイト
          </p>
          <p className="text-dark-400 text-sm mt-4 max-w-lg mx-auto">
            AI分析と専門家の知見を組み合わせた高精度予想で、<br />
            あなたのスポーツ観戦をより楽しく、より充実したものにします
          </p>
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
            { key: 'upcoming', label: '今後の試合', count: upcomingMatches.length },
            { key: 'live', label: 'ライブ', count: liveMatches.length },
            { key: 'completed', label: '終了', count: completedMatches.length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === tab.key
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'text-dark-400 hover:text-white'
              }`}
            >
              {tab.label}
              <span className="ml-1 text-xs opacity-75">({tab.count})</span>
            </button>
          ))}
        </div>
      </motion.section>

      {/* フィルターセクション */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="px-4 mb-6"
      >
        <div className="flex space-x-3">
          {/* スポーツフィルタードロップダウン */}
          <div className="relative dropdown-container">
            <button
              onClick={() => setShowSportDropdown(!showSportDropdown)}
              className="flex items-center space-x-2 px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white hover:border-primary-500/50 transition-all duration-300"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">
                {sportFilter === 'all' ? 'すべてのスポーツ' : sportFilter}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showSportDropdown ? 'rotate-180' : ''}`} />
            </button>
            
            {showSportDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 mt-2 w-48 bg-dark-800 border border-dark-600 rounded-xl shadow-2xl z-50"
              >
                {[
                  { key: 'all', label: 'すべてのスポーツ', icon: '🏟️' },
                  { key: 'サッカー', label: 'サッカー', icon: '⚽' },
                  { key: 'バスケットボール', label: 'バスケットボール', icon: '🏀' }
                ].map((sport) => (
                  <button
                    key={sport.key}
                    onClick={() => {
                      setSportFilter(sport.key)
                      setShowSportDropdown(false)
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-dark-700 transition-colors duration-200 ${
                      sportFilter === sport.key ? 'bg-primary-500/20 text-primary-400' : 'text-white'
                    } ${sport.key === 'all' ? 'rounded-t-xl' : ''} ${sport.key === 'バスケットボール' ? 'rounded-b-xl' : ''}`}
                  >
                    <span className="text-lg">{sport.icon}</span>
                    <span className="text-sm font-medium">{sport.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* ソートドロップダウン */}
          <div className="relative dropdown-container">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center space-x-2 px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white hover:border-primary-500/50 transition-all duration-300"
            >
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">
                {sortBy === 'date' ? '日程順' : sortBy === 'league' ? 'リーグ順' : 'スポーツ順'}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showSortDropdown ? 'rotate-180' : ''}`} />
            </button>
            
            {showSortDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 mt-2 w-48 bg-dark-800 border border-dark-600 rounded-xl shadow-2xl z-50"
              >
                {[
                  { key: 'date', label: '日程', icon: '📅', description: '試合日程が早い順' },
                  { key: 'league', label: 'リーグ', icon: '🏆', description: 'J1 > J2 > J3 > B1 > B2 > B3' },
                  { key: 'sport', label: 'スポーツ', icon: '⚽', description: 'サッカー > バスケットボール' }
                ].map((option) => (
                  <button
                    key={option.key}
                    onClick={() => {
                      setSortBy(option.key)
                      setShowSortDropdown(false)
                    }}
                    className={`w-full flex items-start space-x-3 px-4 py-3 text-left hover:bg-dark-700 transition-colors duration-200 ${
                      sortBy === option.key ? 'bg-primary-500/20 text-primary-400' : 'text-white'
                    } ${option.key === 'date' ? 'rounded-t-xl' : ''} ${option.key === 'sport' ? 'rounded-b-xl' : ''}`}
                  >
                    <span className="text-lg mt-0.5">{option.icon}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{option.label}</div>
                      <div className="text-xs text-dark-400 mt-1">{option.description}</div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </motion.section>

      {/* 試合リスト */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="px-4 space-y-4"
      >
        {getMatchesByTab().map((match, index) => (
          <MatchCard key={match.id} match={match} index={index} />
        ))}
      </motion.section>

      {/* 特徴セクション */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="px-4 py-8"
      >
        <h2 className="text-xl font-display font-bold text-white mb-6 text-center">
          なぜNext Score？
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4 bg-dark-800 rounded-xl p-4">
            <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-primary-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">高精度予想</h3>
              <p className="text-sm text-dark-400">AI分析と専門家の知見を組み合わせた的中率87%の予想</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-dark-800 rounded-xl p-4">
            <div className="w-12 h-12 bg-secondary-500/20 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-secondary-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Winnerチケット対応</h3>
              <p className="text-sm text-dark-400">J1/J2/J3、B1/B2/B3リーグの全試合に対応</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-dark-800 rounded-xl p-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">コミュニティ</h3>
              <p className="text-sm text-dark-400">ファン同士の投票やディスカッションで盛り上がり</p>
            </div>
          </div>
        </div>
      </motion.section>


      <Navigation />
    </div>
  )
}

export default HomePage



