# 贡献指南

首先，感谢你愿意为 I++ OSS Hub 贡献！每一个 Issue、PR、文档改进都让这个社区变得更好。

## 行为准则

参与本项目前，请阅读 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。我们期望所有贡献者遵守其中的规范。

## 我可以贡献什么？

- 📝 修复文档中的错别字、错误链接或不清晰的表述
- 🐛 提交 Bug Report（使用 GitHub Issue）
- 💡 提交新功能提案（使用 RFC Issue 模板）
- 🔧 修复已确认的 Bug 或实现已讨论的功能
- 🌐 改进网站 UI/UX

## 本地环境搭建

### 前置工具

```bash
# 检查 Node.js 版本（需要 >= 18）
node --version

# 检查 pnpm（推荐通过 Corepack 安装）
corepack enable
pnpm --version
```

### 克隆与安装

```bash
git clone https://github.com/ippclub/ippclub-oss-hub.git
cd ippclub-oss-hub
pnpm install
```

### 开发服务器

```bash
pnpm docs:dev
# 访问 http://localhost:5173/ippclub-oss-hub/
```

修改 `docs/` 下的任意 Markdown 或配置文件，浏览器会自动热更新。

## Pull Request 流程

### 1. Fork & 克隆

```bash
# Fork 仓库后，克隆你的 fork
git clone https://github.com/<your-username>/ippclub-oss-hub.git
cd ippclub-oss-hub

# 添加上游仓库
git remote add upstream https://github.com/ippclub/ippclub-oss-hub.git
```

### 2. 创建功能分支

分支命名遵循以下规范：

| 类型 | 格式 | 示例 |
|------|------|------|
| 新功能 | `feat/<描述>` | `feat/add-search-page` |
| Bug 修复 | `fix/<描述>` | `fix/broken-sidebar-link` |
| 文档 | `docs/<描述>` | `docs/update-rfc-guide` |
| 重构 | `refactor/<描述>` | `refactor/projects-data-layer` |
| 工程化 | `chore/<描述>` | `chore/upgrade-vitepress` |

```bash
git checkout -b feat/my-awesome-feature
```

### 3. 进行修改并提交

提交信息（Commit Message）必须遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
<type>(<scope>): <简短描述>

[可选：详细说明]

[可选：关联 Issue，如 Closes #12]
```

**Commit 类型**：
- `feat` — 新功能
- `fix` — Bug 修复
- `docs` — 文档变更
- `refactor` — 代码重构（不引入新功能，不修复 Bug）
- `style` — 格式调整（空格、缩进等，不影响代码逻辑）
- `test` — 测试相关
- `chore` — 构建流程、依赖更新等

**正确示例**：

```
feat(projects): add data-driven project card rendering

Replace static markdown table with Vue v-for cards, driven by
projects.json. Enables easy project addition without editing MD files.

Closes #23
```

**错误示例**（不被接受）：

```
update stuff
fix bug
修改了一些东西
```

### 4. 推送并创建 PR

```bash
git push origin feat/my-awesome-feature
```

然后在 GitHub 上发起 Pull Request，PR 描述需包含：

- **What**：这个 PR 做了什么
- **Why**：为什么需要这个变更（关联 Issue 编号）
- **How to verify**：Reviewer 如何验证这个改动（如适用）

### 5. 等待 CI 与 Code Review

PR 提交后，GitHub Actions 会自动运行：
- ESLint 代码检查
- VitePress 构建验证

**所有检查必须全部通过**（绿色 ✅），才能被合并。随后，维护者会在 **3 个工作日内**完成 Code Review，可能会请求修改，请保持回复。

## 代码风格

本项目使用 ESLint + Prettier 维护统一风格。提交前建议运行：

```bash
# 格式化所有文件
npx prettier --write .

# 运行 ESLint 检查
npx eslint .
```

## 有问题？

在 [GitHub Discussions](https://github.com/ippclub/ippclub-oss-hub/discussions) 提问，维护者会尽快回复。
