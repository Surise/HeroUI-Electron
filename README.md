# Surise - HeroUI Electron 模板

这是一个将 HeroUI 适配到 Electron 的模板项目，方便开发者快速创建基于 HeroUI 的桌面应用程序。

## 项目介绍

一个平平无奇的基于 Next.js 和 HeroUI 的现代化桌面应用模板，专门针对 Electron 环境进行了优化和适配。该项目旨在为希望使用 HeroUI 构建桌面应用的开发者提供一个开箱即用的解决方案。

## 特性

- 使用 Next.js 15 和 App Router
- 集成 HeroUI 组件库，已针对 Electron 环境进行适配
- Tailwind CSS 样式系统
- TypeScript 类型安全
- 支持主题切换
- Electron 桌面应用支持
- 开箱即用的开发和构建配置

## 快速开始

### 开发

```bash
# 安装依赖
npm install

# 启动 Next.js 开发服务器
npm run dev

# 在另一个终端中启动 Electron 应用
npm run electron:dev
```

### 构建

```bash
# 构建 Next.js 应用
npm run build

# 构建 Electron 桌面应用
npm run electron:build
```

## 项目结构

```
.
├── app/              # Next.js App Router 页面
├── components/       # React 组件
├── config/           # 配置文件
├── electron/         # Electron 相关文件
├── public/           # 静态资源
└── styles/           # 全局样式
```

## Electron 支持

此项目已配置为支持 Electron 桌面应用：

- `npm run electron:dev` - 在开发模式下运行 Electron 应用
- `npm run electron:build` - 构建 Electron 桌面应用

在开发模式下，Electron 会连接到 Next.js 开发服务器；在生产模式下，它会加载构建后的静态文件。

## HeroUI 适配说明

本模板已经针对 Electron 环境对 HeroUI 进行了适配，确保在桌面应用环境中正常运行，包括：
- 正确处理 Electron 的安全限制
- 优化组件在桌面环境中的表现
- 确保主题和样式在 Electron 中正确应用

## 使用场景

该模板特别适合以下场景：
- 希望使用 HeroUI 构建桌面应用的开发者
- 需要将 Web 应用转换为桌面应用的项目
- 寻求现代化 UI 组件库的 Electron 项目

## License

Licensed under the [MIT license](https://github.com/heroui-inc/next-app-template/blob/main/LICENSE).