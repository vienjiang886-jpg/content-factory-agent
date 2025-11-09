'use client'

import { useState } from 'react'
import { Search, TrendingUp, Heart, MessageCircle, Cloud, Download, Share2, Loader2 } from 'lucide-react'

export default function AnalysisPage() {
  const [keyword, setKeyword] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const mockHotArticles = [
    { title: '2024年最值得关注的5个技术趋势', likes: 2845, reads: 15234, interaction: 18.7 },
    { title: '如何提升团队协作效率的实用方法', likes: 2341, reads: 12890, interaction: 18.2 },
    { title: 'AI在内容创作中的应用案例分析', likes: 2156, reads: 11789, interaction: 18.3 },
    { title: '创业者必备的时间管理技巧', likes: 1987, reads: 10987, interaction: 18.1 },
    { title: '数字化转型成功的关键要素', likes: 1823, reads: 9876, interaction: 18.5 },
  ]

  const mockInteractionArticles = [
    { title: '如何平衡工作与生活的5个建议', interaction: 25.6, likes: 1654, comments: 342 },
    { title: '远程办公效率提升指南', interaction: 24.3, likes: 1432, comments: 298 },
    { title: '个人品牌建设的实用策略', interaction: 23.8, likes: 1298, comments: 276 },
    { title: '内容营销的10个实用技巧', interaction: 23.2, likes: 1176, comments: 254 },
    { title: '社交媒体运营最佳实践', interaction: 22.9, likes: 1087, comments: 231 },
  ]

  const mockInsights = [
    '技术类和效率提升类内容在当前市场中表现最为突出，用户互动率普遍较高',
    '实用性和可操作性强的内容更容易获得用户的认可和分享',
    'AI和数字化转型相关话题具有持续的热度和增长潜力',
    '工作生活平衡类内容情感共鸣强烈，评论互动率最高',
    '内容长度在1500-2000字时用户完读率和互动率达到最佳平衡点',
  ]

  const handleAnalysis = () => {
    if (!keyword.trim()) return

    setIsAnalyzing(true)
    setAnalysisProgress(0)

    const interval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsAnalyzing(false)
            setShowResults(true)
          }, 500)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">选题分析</h1>

        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="输入关键词进行选题分析..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleAnalysis()}
              />
            </div>
            <button
              onClick={handleAnalysis}
              disabled={!keyword.trim() || isAnalyzing}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
                  分析中...
                </>
              ) : (
                '开始分析'
              )}
            </button>
            <button
              onClick={() => setKeyword('')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              清除
            </button>
          </div>

          {isAnalyzing && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-700">分析进度: 正在分析第{Math.floor(analysisProgress * 0.2)}/20篇文章...</span>
                <span className="text-sm text-blue-600">{analysisProgress}%</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {showResults && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">分析报告</h2>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4" />
                导出
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Share2 className="w-4 h-4" />
                分享
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-red-600" />
                <h3 className="font-semibold text-gray-900">点赞量Top5</h3>
              </div>
              <div className="space-y-3">
                {mockHotArticles.map((article, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-sm font-medium text-gray-500 mt-1">{index + 1}.</span>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 mb-1">{article.title}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {article.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {article.reads}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold text-gray-900">互动率Top5</h3>
              </div>
              <div className="space-y-3">
                {mockInteractionArticles.map((article, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-sm font-medium text-gray-500 mt-1">{index + 1}.</span>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 mb-1">{article.title}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="text-green-600 font-medium">{article.interaction}%</span>
                        <span>{article.likes}赞</span>
                        <span>{article.comments}评</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Cloud className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">高频词云</h3>
              </div>
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <Cloud className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">词云可视化</p>
                  <p className="text-xs text-gray-500 mt-1">技术、效率、AI、协作、创新</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-4">选题洞察</h3>
            <div className="space-y-3">
              {mockInsights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-blue-600 mt-1">🔍</span>
                  <p className="text-sm text-gray-700 leading-relaxed">{insight}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <button className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                一键生成内容
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}