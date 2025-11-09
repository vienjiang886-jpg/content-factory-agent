'use client'

import { useState } from 'react'
import { RefreshCw, Download, TrendingUp, FileText, MessageCircle, Heart, BarChart3, PieChart, Smartphone, Monitor } from 'lucide-react'

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')

  const statsCards = [
    {
      title: '总文章数',
      value: '156',
      change: '+12',
      changeType: 'increase',
      period: '本月',
      icon: FileText,
      color: 'blue',
    },
    {
      title: '发布成功率',
      value: '98.5%',
      change: '+2.3%',
      changeType: 'increase',
      period: '较上月',
      icon: BarChart3,
      color: 'green',
    },
    {
      title: '总互动量',
      value: '12.5k',
      change: '+3.2k',
      changeType: 'increase',
      period: '本月',
      icon: MessageCircle,
      color: 'purple',
    },
  ]

  const hotArticles = [
    { rank: 1, title: '提升工作效率的5个AI工具推荐', likes: 2845, views: 15234, platform: '公众号' },
    { rank: 2, title: '如何平衡工作与生活的5个建议', likes: 2341, views: 12890, platform: '小红书' },
    { rank: 3, title: '2024年最值得关注的5个技术趋势', likes: 2156, views: 11789, platform: '公众号' },
    { rank: 4, title: 'AI在内容创作中的应用案例分析', likes: 1987, views: 10987, platform: '小红书' },
    { rank: 5, title: '数字化转型成功的关键要素', likes: 1823, views: 9876, platform: '公众号' },
  ]

  const platformStats = [
    { platform: '小红书', icon: Smartphone, count: 89, color: 'pink' },
    { platform: '公众号', icon: Monitor, count: 67, color: 'green' },
  ]

  const chartData = [
    { date: '01-09', articles: 3, interactions: 245 },
    { date: '01-10', articles: 5, interactions: 389 },
    { date: '01-11', articles: 2, interactions: 156 },
    { date: '01-12', articles: 8, interactions: 623 },
    { date: '01-13', articles: 4, interactions: 298 },
    { date: '01-14', articles: 6, interactions: 445 },
    { date: '01-15', articles: 3, interactions: 234 },
  ]

  const getChangeColor = (type: string) => {
    return type === 'increase' ? 'text-green-600' : 'text-red-600'
  }

  const getChangeIcon = (type: string) => {
    return type === 'increase' ? '↑' : '↓'
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">数据看板</h1>
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="7d">最近7天</option>
              <option value="30d">最近30天</option>
              <option value="90d">最近90天</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-4 h-4" />
              刷新
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              导出
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {statsCards.map((card, index) => {
            const Icon = card.icon
            return (
              <div key={index} className="bg-white border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-${card.color}-50`}>
                    <Icon className={`w-6 h-6 text-${card.color}-600`} />
                  </div>
                  <span className={`text-sm font-medium ${getChangeColor(card.changeType)}`}>
                    {getChangeIcon(card.changeType)} {card.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
                <p className="text-sm text-gray-600">{card.title}</p>
                <p className="text-xs text-gray-500 mt-1">{card.period}</p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">发布趋势图</h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">发布数量和互动趋势</p>
                <p className="text-sm text-gray-500 mt-1">过去7天的数据对比</p>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">平台发布统计</h3>
            <div className="space-y-4">
              {platformStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-${stat.color}-50`}>
                        <Icon className={`w-5 h-5 text-${stat.color}-600`} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{stat.platform}</p>
                        <p className="text-sm text-gray-600">{stat.count} 篇文章</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900">
                        {stat.platform === '小红书' ? '89' : '67'}%
                      </p>
                      <p className="text-xs text-gray-500">占比</p>
                    </div>
                  </div>
                )
              })}
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">成功率</span>
                  <span className="text-lg font-semibold text-green-600">98.5%</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-600">平均互动</span>
                  <span className="text-lg font-semibold text-gray-900">156/篇</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">热门文章排行</h3>
            <div className="space-y-3">
              {hotArticles.map((article) => (
                <div key={article.rank} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <span className={`text-lg font-bold ${
                    article.rank === 1 ? 'text-yellow-500' :
                    article.rank === 2 ? 'text-gray-400' :
                    article.rank === 3 ? 'text-orange-600' :
                    'text-gray-500'
                  }`}>
                    {article.rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 truncate mb-1">
                      {article.title}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {article.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {article.views}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        article.platform === '小红书'
                          ? 'bg-pink-100 text-pink-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {article.platform}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">互动数据分布</h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">互动数据饼图</p>
                <p className="text-sm text-gray-500 mt-1">点赞、评论、分享分布</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-lg font-semibold text-red-600">65%</p>
                <p className="text-xs text-gray-600">点赞</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-blue-600">25%</p>
                <p className="text-xs text-gray-600">评论</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-green-600">10%</p>
                <p className="text-xs text-gray-600">分享</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}