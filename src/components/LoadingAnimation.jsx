import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const LoadingAnimation = ({ onComplete }) => {
  const [showText, setShowText] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)

  useEffect(() => {
    // ロゴテキストを0.5秒後に表示
    const textTimer = setTimeout(() => setShowText(true), 500)
    // サブタイトルを1.5秒後に表示
    const subtitleTimer = setTimeout(() => setShowSubtitle(true), 1500)
    // 4秒後にアニメーション完了
    const completeTimer = setTimeout(() => onComplete(), 4000)

    return () => {
      clearTimeout(textTimer)
      clearTimeout(subtitleTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center"
      >
        {/* 背景の動的なパーティクル効果 */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary-400 rounded-full opacity-20"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 0
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        {/* メインコンテンツ */}
        <div className="relative z-10 text-center">
          {/* ロゴテキスト */}
          <AnimatePresence>
            {showText && (
              <motion.div
                initial={{ 
                  opacity: 0, 
                  y: 50, 
                  scale: 0.5,
                  rotateX: -90
                }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  rotateX: 0
                }}
                transition={{ 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
                className="mb-4"
              >
                <motion.h1 
                  className="text-6xl md:text-8xl font-display font-bold gradient-text"
                  animate={{
                    textShadow: [
                      "0 0 20px rgba(34, 197, 94, 0.5)",
                      "0 0 40px rgba(34, 197, 94, 0.8)",
                      "0 0 20px rgba(34, 197, 94, 0.5)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  Next Score
                </motion.h1>
              </motion.div>
            )}
          </AnimatePresence>

          {/* サブタイトル */}
          <AnimatePresence>
            {showSubtitle && (
              <motion.div
                initial={{ 
                  opacity: 0, 
                  y: 30,
                  scale: 0.8
                }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  scale: 1
                }}
                transition={{ 
                  duration: 0.6,
                  delay: 0.2,
                  type: "spring",
                  stiffness: 150
                }}
              >
                <motion.p 
                  className="text-xl md:text-2xl text-primary-300 font-medium"
                  animate={{
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  スポーツ予想サイト
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ローディングバー */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 2.0 }}
            className="mt-8 w-64 h-1 bg-dark-700 rounded-full mx-auto overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                duration: 2.0,
                delay: 2.0,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* パルス効果 */}
          <motion.div
            className="absolute inset-0 -z-10"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-96 h-96 bg-primary-500 rounded-full blur-3xl mx-auto" />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default LoadingAnimation
