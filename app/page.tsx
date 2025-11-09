import Link from 'next/link'
import { Brain, PenTool, Send, BarChart3, ArrowRight } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Brain,
      title: '选题分析',
      description: '基于AI的智能选题分析，获取热门内容洞察',
      href: '/analysis',
      color: 'blue',
    },
    {
      icon: PenTool,
      title: '内容创作',
      description: '一键生成高质量内容，支持多种平台格式',
      href: '/creation',
      color: 'green',
    },
    {
      icon: Send,
      title: '发布管理',
      description: '多平台统一发布，智能化管理您的内容',
      href: '/publish',
      color: 'purple',
    },
    {
      icon: BarChart3,
      title: '数据看板',
      description: '实时数据统计，深度分析内容表现',
      href: '/dashboard',
      color: 'orange',
    },
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          智能内容创作与发布平台
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          通过AI技术驱动的内容工厂，帮您快速分析选题、创作高质量内容，并一键发布到多个平台
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/analysis"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            开始使用
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            查看演示
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            核心功能
          </h2>
          <p className="text-lg text-gray-600">
            从选题分析到内容发布，一站式解决您的所有需求
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="group bg-white p-8 rounded-xl shadow-sm border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 bg-${feature.color}-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-${feature.color}-100 transition-colors`}>
                  <Icon className={`w-6 h-6 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center text-primary-600 font-medium">
                  了解更多
                  <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-gray-50 rounded-2xl p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            使用流程
          </h2>
          <p className="text-lg text-gray-600">
            简单三步，高效创作
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              输入关键词
            </h3>
            <p className="text-gray-600">
              输入您感兴趣的关键词，系统将自动分析相关内容
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-green-600">2</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              AI智能创作
            </h3>
            <p className="text-gray-600">
              基于分析结果，AI为您生成高质量的内容和配图
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-purple-600">3</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              一键发布
            </h3>
            <p className="text-gray-600">
              选择目标平台，一键发布到小红书、公众号等多个平台
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16 bg-gradient-to-r from-primary-600 to-indigo-600 rounded-2xl">
        <h2 className="text-3xl font-bold text-white mb-4">
          准备开始您的内容创作之旅？
        </h2>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          立即体验AI驱动的内容创作工具，提升您的内容创作效率
        </p>
        <Link
          href="/analysis"
          className="inline-flex items-center px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-lg"
        >
          免费开始使用
          <ArrowRight className="ml-2 w-6 h-6" />
        </Link>
      </section>
    </div>
  )
}