'use client'

import { useState } from 'react'
import { Plus, Filter, Edit3, Eye, Send, CheckCircle, Clock, XCircle, MoreHorizontal, Calendar, Image, FileText, ChevronDown } from 'lucide-react'

export default function PublishPage() {
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedSort, setSelectedSort] = useState('created')
  const [showPublishModal, setShowPublishModal] = useState(false)
  const [selectedArticle, setSelectedArticle] = useState<any>(null)
  const [selectedItems, setSelectedItems] = useState<number[]>([])

  const mockArticles = [
    {
      id: 1,
      title: '提升工作效率的5个AI工具推荐',
      status: 'draft',
      createdTime: '2024-01-15',
      wordCount: 1250,
      platforms: ['xiaohongshu', 'wechat'],
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200',
    },
    {
      id: 2,
      title: '2024年最值得关注的5个技术趋势',
      status: 'pending',
      createdTime: '2024-01-14',
      wordCount: 1800,
      platforms: ['wechat'],
      thumbnail: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=200',
    },
    {
      id: 3,
      title: '如何平衡工作与生活的5个建议',
      status: 'published',
      createdTime: '2024-01-13',
      publishedTime: '2024-01-14',
      wordCount: 980,
      platforms: ['xiaohongshu'],
      thumbnail: 'https://images.unsplash.com/photo-1666875753105-c63a6f331dc2?w=200',
    },
    {
      id: 4,
      title: '数字化转型成功的关键要素',
      status: 'failed',
      createdTime: '2024-01-12',
      wordCount: 1500,
      platforms: ['wechat'],
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200',
      errorMessage: '公众号API调用失败',
    },
    {
      id: 5,
      title: 'AI在内容创作中的应用案例分析',
      status: 'published',
      createdTime: '2024-01-11',
      publishedTime: '2024-01-12',
      wordCount: 1650,
      platforms: ['xiaohongshu', 'wechat'],
      thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200',
    },
  ]

  const statusOptions = [
    { value: 'all', label: '全部' },
    { value: 'draft', label: '草稿' },
    { value: 'pending', label: '待发布' },
    { value: 'published', label: '已发布' },
    { value: 'failed', label: '发布失败' },
  ]

  const sortOptions = [
    { value: 'created', label: '创建时间' },
    { value: 'modified', label: '修改时间' },
    { value: 'title', label: '标题' },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft':
        return <FileText className="w-4 h-4 text-gray-500" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'published':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft':
        return '草稿'
      case 'pending':
        return '待发布'
      case 'published':
        return '已发布'
      case 'failed':
        return '发布失败'
      default:
        return status
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-700'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'published':
        return 'bg-green-100 text-green-700'
      case 'failed':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const filteredArticles = mockArticles.filter(article => {
    if (selectedStatus === 'all') return true
    return article.status === selectedStatus
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(filteredArticles.map(article => article.id))
    } else {
      setSelectedItems([])
    }
  }

  const handleSelectItem = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedItems([...selectedItems, id])
    } else {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id))
    }
  }

  const handlePublish = (article: any) => {
    setSelectedArticle(article)
    setShowPublishModal(true)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">发布管理</h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              批量操作
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <Plus className="w-4 h-4" />
              新建内容
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">筛选:</span>
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-1.5 pr-8 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">排序:</span>
            <div className="relative">
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-1.5 pr-8 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <input
              type="checkbox"
              checked={selectedItems.length === filteredArticles.length}
              onChange={(e) => handleSelectAll(e.target.checked)}
              className="rounded border-gray-300"
            />
            <span className="text-sm font-medium text-gray-700">全选</span>
            <span className="text-sm text-gray-500">
              已选择 {selectedItems.length} 项
            </span>
          </div>

          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <input
                  type="checkbox"
                  checked={selectedItems.includes(article.id)}
                  onChange={(e) => handleSelectItem(article.id, e.target.checked)}
                  className="mt-1 rounded border-gray-300"
                />

                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="w-20 h-20 object-cover rounded-lg"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-base font-semibold text-gray-900 truncate pr-2">
                      {article.title}
                    </h3>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(article.status)}
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(article.status)}`}>
                        {getStatusText(article.status)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>创建时间: {article.createdTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      <span>字数: {article.wordCount}</span>
                    </div>
                    {article.publishedTime && (
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        <span>发布时间: {article.publishedTime}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <span>发布平台: </span>
                      <span className="text-gray-700">
                        {article.platforms.map((platform, index) => (
                          <span key={platform}>
                            {platform === 'xiaohongshu' ? '小红书' : '公众号'}
                            {index < article.platforms.length - 1 && ' + '}
                          </span>
                        ))}
                      </span>
                    </div>
                  </div>

                  {article.status === 'failed' && article.errorMessage && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                      <p className="text-sm text-red-700">{article.errorMessage}</p>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePublish(article)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <Send className="w-3 h-3" />
                      发布
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <Edit3 className="w-3 h-3" />
                      编辑
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <Eye className="w-3 h-3" />
                      预览
                    </button>
                    <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          <div className="text-sm text-gray-600">
            显示 1-{filteredArticles.length} 条，共 {mockArticles.length} 条
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              上一页
            </button>
            <button className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg">1</button>
            <button className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">2</button>
            <button className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">3</button>
            <span className="px-2 text-gray-500">...</span>
            <button className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">10</button>
            <button className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              下一页
            </button>
          </div>
        </div>
      </div>

      {/* 发布弹窗 */}
      {showPublishModal && selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">发布到平台</h2>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  📱 小红书发布
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="flex items-center gap-3 mb-4">
                    <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                    <span className="text-sm font-medium text-gray-700">发布到小红书</span>
                  </label>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">封面图片</label>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                          选择图片
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                          自动生成
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">标签</label>
                      <input
                        type="text"
                        placeholder="#美食 #探店 #生活"
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                        defaultValue="#效率提升 #AI工具 #工作技巧"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">发布时间</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2">
                          <input type="radio" name="publishTime1" defaultChecked />
                          <span className="text-sm">立即发布</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" name="publishTime1" />
                          <span className="text-sm">定时发布</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  📄 公众号发布
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="flex items-center gap-3 mb-4">
                    <input type="checkbox" className="rounded border-gray-300" defaultChecked={selectedArticle.platforms.includes('wechat')} />
                    <span className="text-sm font-medium text-gray-700">发布到公众号</span>
                  </label>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">封面图片</label>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                          选择图片
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                          自动生成
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">摘要</label>
                      <textarea
                        placeholder="文章摘要预览..."
                        className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none"
                        rows={3}
                        defaultValue="在这个数字化时代，掌握合适的AI工具对于提升工作效率至关重要。今天我要和大家分享5个我个人常用的AI工具..."
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded border-gray-300" />
                        <span className="text-sm font-medium text-gray-700">原创声明</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">发布时间</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2">
                          <input type="radio" name="publishTime2" defaultChecked />
                          <span className="text-sm">立即发布</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" name="publishTime2" />
                          <span className="text-sm">定时发布</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t flex justify-end gap-3">
              <button
                onClick={() => setShowPublishModal(false)}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  setShowPublishModal(false)
                  // 这里可以添加发布逻辑
                }}
                className="px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                确认发布
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}