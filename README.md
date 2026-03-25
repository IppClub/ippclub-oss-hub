# I++ OSS Hub

**东南大学 I++ 俱乐部开源孵化器**

[![Deploy to GitHub Pages](https://github.com/ippclub/ippclub-oss-hub/actions/workflows/deploy.yml/badge.svg)](https://github.com/ippclub/ippclub-oss-hub/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-00d084.svg)](./LICENSE)

---

## 项目简介

I++ OSS Hub 是[东南大学 I++ 俱乐部](https://github.com/ippclub)的开源孵化平台，致力于将同学们的技术 Idea 通过真实的工程化流程孵化为有实际价值的开源产品。

**核心理念**：

- 🚫 **零侵入个人环境**：不要求本地安装特定工具链，一切通过云端 CI/CD 完成
- ☁️ **云端基础设施**：俱乐部提供 GitHub 组织、Actions 配额、Pages 托管等资源
- 🔬 **真实工程文化**：分支保护、代码审查、Conventional Commits——对标真实大厂工作流

## 在孵项目

| 项目 | 简介 | 状态 |
|------|------|------|
| [Blog2MD](https://github.com/ippclub/blog2md) | 跨平台 CLI，将博客结构化转换为 Markdown | 🟡 寻找合伙人 |

## 本地运行

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 9.0.0

### 快速开始

```bash
# 克隆仓库
git clone https://github.com/ippclub/ippclub-oss-hub.git
cd ippclub-oss-hub

# 安装依赖
pnpm install

# 启动开发服务器（默认 http://localhost:5173/ippclub-oss-hub/）
pnpm docs:dev
```

### 构建与预览

```bash
# 生产构建
pnpm docs:build

# 本地预览构建产物
pnpm docs:preview
```

## 技术栈

| 技术 | 说明 |
|------|------|
| [VitePress](https://vitepress.dev/) | 静态站点生成框架（基于 Vite + Vue 3） |
| [pnpm](https://pnpm.io/) | 高效的包管理器 |
| [GitHub Actions](https://github.com/features/actions) | CI/CD 与自动化部署 |
| [GitHub Pages](https://pages.github.com/) | 静态站点托管 |
| ESLint + Prettier | 代码规范与格式化 |

## 如何贡献

请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)，了解完整的贡献流程。

简短版本：提交 PR → CI 检查 → Code Review → 合并。

## 许可证

本项目采用 [MIT License](./LICENSE)。

---

*由 SEU I++ Club 用 ❤️ 维护*
