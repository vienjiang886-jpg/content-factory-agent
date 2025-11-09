# 内容工厂Agent (Content Factory Agent)

一个基于AI的智能内容创作与发布平台，帮助用户高效地分析选题、创作内容并发布到多个平台。

## 功能特性

### 🔍 选题分析
- 基于关键词的智能内容分析
- 热门文章和互动率排行
- 高频词云可视化
- AI驱动的选题洞察

### ✍️ 内容创作
- 支持多种内容类型（小红书笔记、公众号文章）
- 智能文章生成和配图
- 实时预览和编辑功能
- 可调节的风格和参数设置

### 📤 发布管理
- 统一的多平台发布管理
- 文章状态跟踪（草稿、待发布、已发布、发布失败）
- 批量操作支持
- 发布配置自定义

### 📊 数据看板
- 核心数据统计展示
- 发布趋势分析
- 平台发布统计
- 热门文章排行榜

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **图标**: Lucide React
- **图表**: Recharts
- **构建工具**: Turbopack

## 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
content-factory-agent/
├── app/                    # Next.js App Router 页面
│   ├── analysis/          # 选题分析页面
│   ├── creation/          # 内容创作页面
│   ├── publish/           # 发布管理页面
│   ├── dashboard/         # 数据看板页面
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局组件
│   └── page.tsx           # 首页
├── components/            # 可复用组件
│   └── Navigation.tsx     # 导航组件
├── public/               # 静态资源
├── .gitignore            # Git忽略文件
├── README.md             # 项目说明文档
├── next.config.js        # Next.js配置
├── package.json          # 项目依赖和脚本
├── postcss.config.js     # PostCSS配置
├── tailwind.config.js    # Tailwind CSS配置
└── tsconfig.json         # TypeScript配置
```

## 主要页面

### 首页 (/)
项目介绍和功能概览，提供快速导航到各个功能模块。

### 选题分析 (/analysis)
- 输入关键词进行内容分析
- 查看热门文章排行和互动数据
- 获取AI生成的选题洞察
- 一键跳转到内容创作

### 内容创作 (/creation)
- 选择选题洞察或自定义主题
- 配置内容类型和风格参数
- 实时预览生成的文章内容
- 保存草稿或提交到发布管理

### 发布管理 (/publish)
- 管理所有创作的文章
- 按状态筛选和排序文章
- 配置发布参数并执行发布
- 跟踪发布状态和结果

### 数据看板 (/dashboard)
- 查看核心数据统计
- 分析发布趋势和平台表现
- 了解热门文章和互动情况
- 导出数据报告

## 开发计划

- [ ] 后端API开发（选题分析、内容生成、发布接口）
- [ ] 数据库集成（SQLite/PostgreSQL）
- [ ] 用户认证和权限管理
- [ ] 真实API集成（公众号、小红书等平台）
- [ ] 图片处理和存储优化
- [ ] 性能优化和缓存机制
- [ ] 部署和CI/CD配置

## 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 Issue: [GitHub Issues](https://github.com/your-username/content-factory-agent/issues)
- 邮箱: your-email@example.com

---

**注意**: 当前版本为前端原型，所有数据均为模拟数据，用于演示和UI测试。