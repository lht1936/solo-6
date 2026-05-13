# 微博热搜 & 小红书帖子 微信小程序

一个基于微信小程序的微博热搜查看应用，点击热搜可查看相关小红书帖子。

## 项目结构

```
solo-6/
├── backend/           # 后端服务 (Node.js + Express)
│   ├── server.js     # 服务器主文件
│   └── package.json   # 后端依赖配置
└── miniprogram/       # 微信小程序
    ├── app.js
    ├── app.json
    ├── app.wxss
    └── pages/
        ├── index/      # 热搜列表页面
        └── posts/      # 小红书帖子列表页面
```

## 功能特点

- 🔥 实时微博热搜榜单展示
- 📖 点击热搜查看相关小红书风格帖子
- 🖼️ 展示帖子图片、文字、作者头像、用户名
- 📊 显示点赞、评论、收藏数据
- 🎨 精美的渐变色UI设计

## 后端API

### 获取微博热搜
```
GET /api/weibo-hotsearch
```

### 获取小红书相关帖子
```
GET /api/xiaohongshu?keyword=关键词
```

## 运行方式

### 1. 启动后端服务

```bash
cd backend
npm install
npm start
```

服务器将在 http://localhost:3001 启动

### 2. 打开微信小程序

1. 打开微信开发者工具
2. 导入项目，选择 `miniprogram` 目录
3. 配置小程序合法域名（开发阶段可开启"不校验合法域名"）

## 技术栈

**后端：**
- Node.js
- Express
- Axios (HTTP请求)
- Cheerio (HTML解析)
- CORS (跨域支持)

**前端：**
- 微信小程序原生开发
- WXML / WXSS / JavaScript

## 注意事项

⚠️ 由于微博和小红书有反爬机制，实际爬虫可能会失败或被封禁
   当前版本使用模拟数据保证正常演示功能
   
⚠️ 微信小程序正式发布需要配置合法域名白名单
   开发测试时请在开发者工具中勾选"不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书"

