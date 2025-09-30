import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '../components/Header'
import Navigation from '../components/Navigation'
import { Play, FileText, ExternalLink, Calendar, Clock } from 'lucide-react'

const MediaPage = () => {
  const [activeTab, setActiveTab] = useState('videos')

  // サンプルデータ
  const videos = [
    {
      id: 1,
      title: '浦和vs名古屋 試合前分析',
      thumbnail: 'https://via.placeholder.com/300x200/1e293b/ffffff?text=試合分析',
      duration: '15:32',
      views: '2.3K',
      date: '2024年1月14日',
      category: '試合分析'
    },
    {
      id: 2,
      title: 'J1リーグ 第20節 ハイライト',
      thumbnail: 'https://via.placeholder.com/300x200/1e293b/ffffff?text=ハイライト',
      duration: '8:45',
      views: '5.1K',
      date: '2024年1月13日',
      category: 'ハイライト'
    },
    {
      id: 3,
      title: 'バスケットボール B1リーグ 展望',
      thumbnail: 'https://via.placeholder.com/300x200/1e293b/ffffff?text=B1展望',
      duration: '12:18',
      views: '1.8K',
      date: '2024年1月12日',
      category: '展望'
    }
  ]

  const articles = [
    {
      id: 1,
      title: '不調の名古屋、ホーム浦和に付け入る隙無し！',
      excerpt: '今季アウェイで苦戦を強いられている名古屋グランパス。ホームで圧倒的な強さを見せる浦和レッズとの対戦は...',
      image: 'https://via.placeholder.com/300x200/1e293b/ffffff?text=記事1',
      date: '2024年1月14日',
      readTime: '3分',
      category: '試合予想'
    },
    {
      id: 2,
      title: '千葉ジェッツの圧倒的ホーム力の秘密',
      excerpt: 'B1リーグで圧倒的なホーム成績を誇る千葉ジェッツ。その強さの秘密を分析します...',
      image: 'https://via.placeholder.com/300x200/1e293b/ffffff?text=記事2',
      date: '2024年1月13日',
      readTime: '5分',
      category: 'チーム分析'
    },
    {
      id: 3,
      title: 'Winnerチケットで勝つための戦略',
      excerpt: 'スポーツベッティングで勝率を上げるための戦略と分析手法を詳しく解説...',
      image: 'https://via.placeholder.com/300x200/1e293b/ffffff?text=記事3',
      date: '2024年1月12日',
      readTime: '7分',
      category: '戦略'
    }
  ]

  const getContentByTab = () => {
    switch (activeTab) {
      case 'videos':
        return videos
      case 'articles':
        return articles
      default:
        return videos
    }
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
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold gradient-text mb-2">
            メディア
          </h1>
          <p className="text-dark-300 text-sm leading-relaxed">
            スポーツ分析動画と記事で<br />
            より深い予想を
          </p>
        </div>
      </motion.section>

      {/* タブナビゲーション */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="px-4 mb-6"
      >
        <div className="flex space-x-1 bg-dark-800 rounded-xl p-1">
          {[
            { key: 'videos', label: '動画', count: videos.length, icon: Play },
            { key: 'articles', label: '記事', count: articles.length, icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                  activeTab === tab.key
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'text-dark-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className="text-xs opacity-75">({tab.count})</span>
              </button>
            )
          })}
        </div>
      </motion.section>

      {/* コンテンツリスト */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="px-4 space-y-4"
      >
        {activeTab === 'videos' ? (
          // 動画コンテンツ
          videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-dark-800 rounded-2xl overflow-hidden border border-dark-700 cursor-pointer hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
                <div className="absolute top-2 left-2 bg-primary-500/90 text-white text-xs px-2 py-1 rounded">
                  {video.category}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white mb-2 line-clamp-2">
                  {video.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-dark-400">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-3 h-3" />
                    <span>{video.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>{video.views}回視聴</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          // 記事コンテンツ
          articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-dark-800 rounded-2xl overflow-hidden border border-dark-700 cursor-pointer hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-24 h-24 object-cover"
                />
                <div className="flex-1 p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="bg-secondary-500/20 text-secondary-400 text-xs px-2 py-1 rounded">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-dark-400 mb-3 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-dark-400">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.section>

      <Navigation />
    </div>
  )
}

export default MediaPage

