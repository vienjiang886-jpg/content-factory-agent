'use client'

import { useState } from 'react'
import { Lightbulb, FileText, Palette, Type, Image, Target, RefreshCw, Save, Send, Loader2, Edit3, Eye } from 'lucide-react'

export default function CreationPage() {
  const [selectedInsight, setSelectedInsight] = useState('')
  const [contentType, setContentType] = useState('xiaohongshu')
  const [isCreating, setIsCreating] = useState(false)
  const [creationProgress, setCreationProgress] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [customTopic, setCustomTopic] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)

  const mockInsights = [
    { id: 1, title: '技术类和效率提升类内容表现突出' },
    { id: 2, title: '实用性和可操作性强内容更受欢迎' },
    { id: 3, title: 'AI和数字化转型话题持续火热' },
    { id: 4, title: '工作生活平衡内容情感共鸣强' },
    { id: 5, title: '1500-2000字为最佳内容长度' },
  ]

  const mockArticle = {
    title: '提升工作效率的5个AI工具推荐',
    content: `在这个数字化时代，掌握合适的AI工具对于提升工作效率至关重要。今天我要和大家分享5个我个人常用的AI工具，希望能帮助大家在工作事半功倍。

## 1. ChatGPT - 智能对话助手
作为最知名的AI对话工具，ChatGPT不仅能帮助回答问题，还能协助写作、编程、翻译等多种任务。特别是在需要快速获取信息或思路时，它是一个非常强大的助手。

## 2. Notion AI - 智能笔记管理
Notion AI将人工智能无缝集成到笔记管理中，能够帮助我们自动总结会议内容、生成大纲、优化表达等。对于经常需要整理大量信息的朋友来说，这个工具非常实用。

## 3. Midjourney - AI图像生成
在需要制作配图或设计素材时，Midjourney能够根据文字描述生成高质量的图像。这为我们这些非设计专业人士提供了很大的便利。

## 4. Grammarly - 智能写作助手
无论是写邮件、报告还是社交媒体内容，Grammarly都能帮助我们检查语法错误，提升表达质量。它支持多种语言，对于需要中英文切换工作的朋友特别有用。

## 5. Zapier - 自动化工作流
Zapier能够连接不同的应用程序，创建自动化的工作流程。通过设置触发器和动作，可以大大减少重复性工作，让工作更高效。

这些工具各有特色，选择适合自己的工具组合，才能真正提升工作效率。大家还有什么好用的AI工具推荐吗？欢迎在评论区分享！`,
    images: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600',
      'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600',
    ],
    stats: {
      wordCount: 1250,
      readTime: 5,
    }
  }

  const handleCreateContent = () => {
    if (!selectedInsight && !customTopic.trim()) return

    setIsCreating(true)
    setCreationProgress('正在生成文章大纲...')

    setTimeout(() => {
      setCreationProgress('正在获取相关图片...')
      setTimeout(() => {
        setCreationProgress('正在生成完整内容...')
        setTimeout(() => {
          setIsCreating(false)
          setShowPreview(true)
          setCreationProgress('')
        }, 1500)
      }, 1500)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">内容创作</h1>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Edit3 className="w-4 h-4" />
              草稿箱
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <FileText className="w-4 h-4" />
              历史
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-600" />
                选择选题洞察
              </h3>
              <div className="space-y-2">
                {mockInsights.map((insight) => (
                  <label
                    key={insight.id}
                    className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200 cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <input
                      type="radio"
                      name="insight"
                      checked={selectedInsight === insight.title}
                      onChange={() => setSelectedInsight(insight.title)}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">{insight.title}</span>
                  </label>
                ))}
                <button
                  onClick={() => setShowCustomInput(!showCustomInput)}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors"
                >
                  + 自定义主题
                </button>
              </div>

              {showCustomInput && (
                <div className="mt-3">
                  <textarea
                    placeholder="输入自定义创作主题..."
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows={3}
                  />
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">内容类型</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors">
                  <input
                    type="radio"
                    name="contentType"
                    value="xiaohongshu"
                    checked={contentType === 'xiaohongshu'}
                    onChange={(e) => setContentType(e.target.value)}
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-900">小红书笔记</span>
                    <p className="text-xs text-gray-500">轻松活泼，注重图片和情感表达</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors">
                  <input
                    type="radio"
                    name="contentType"
                    value="wechat"
                    checked={contentType === 'wechat'}
                    onChange={(e) => setContentType(e.target.value)}
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-900">公众号文章</span>
                    <p className="text-xs text-gray-500">专业深入，注重逻辑和价值传递</p>
                  </div>
                </label>
              </div>
            </div>

            <button
              onClick={handleCreateContent}
              disabled={(!selectedInsight && !customTopic.trim()) || isCreating}
              className="w-full px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {isCreating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
                  创作中...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 inline mr-2" />
                  开始创作
                </>
              )}
            </button>
          </div>

          <div className="lg:col-span-2">
            {isCreating && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-3" />
                <p className="text-blue-700">{creationProgress}</p>
              </div>
            )}

            {!isCreating && !showPreview && (
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">选择选题洞察开始创作</p>
                <p className="text-sm text-gray-500">AI将根据选题洞察自动生成高质量内容</p>
              </div>
            )}

            {showPreview && (
              <div className="space-y-4">
                <div className="bg-white border rounded-lg overflow-hidden">
                  <div className="p-4 border-b bg-gray-50">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">文章预览</h3>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">{mockArticle.title}</h2>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span>{mockArticle.stats.wordCount}字</span>
                      <span>预计阅读 {mockArticle.stats.readTime} 分钟</span>
                      <span>适合{contentType === 'xiaohongshu' ? '小红书' : '公众号'}</span>
                    </div>

                    <div className="prose max-w-none text-gray-700">
                      {mockArticle.content.split('\n').map((paragraph, index) => {
                        if (paragraph.startsWith('##')) {
                          return (
                            <h3 key={index} className="text-lg font-semibold text-gray-900 mt-6 mb-3">
                              {paragraph.replace('## ', '')}
                            </h3>
                          )
                        }
                        if (paragraph.trim()) {
                          return (
                            <p key={index} className="mb-4 leading-relaxed">
                              {paragraph}
                            </p>
                          )
                        }
                        return null
                      })}
                    </div>

                    {mockArticle.images.length > 0 && (
                      <div className="mt-6">
                        <h4 className="text-sm font-medium text-gray-900 mb-3">配图</h4>
                        <div className="grid grid-cols-2 gap-4">
                          {mockArticle.images.map((image, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={image}
                                alt={`配图${index + 1}`}
                                className="w-full h-48 object-cover rounded-lg"
                              />
                              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity rounded-lg" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">创作控制面板</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                        <Palette className="w-4 h-4" />
                        风格调整
                      </label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                        <option>专业商务</option>
                        <option>轻松活泼</option>
                        <option>温暖亲切</option>
                      </select>
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                        <Type className="w-4 h-4" />
                        字数调整
                      </label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                        <option>800-1000字</option>
                        <option>1000-1500字</option>
                        <option>1500-2000字</option>
                      </select>
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                        <Image className="w-4 h-4" />
                        图片数量
                      </label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                        <option>1-2张</option>
                        <option>3-4张</option>
                        <option>5-6张</option>
                      </select>
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                        <Target className="w-4 h-4" />
                        目标平台
                      </label>
                      <select className="w-full p-2 border border-gray-300 rounded-lg text-sm">
                        <option>小红书</option>
                        <option>公众号</option>
                        <option>全平台</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <RefreshCw className="w-4 h-4" />
                      重新生成
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <Save className="w-4 h-4" />
                      保存草稿
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                      <Send className="w-4 h-4" />
                      提交到发布管理
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}