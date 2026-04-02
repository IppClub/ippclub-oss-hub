---
title: 孵化大厅
description: I++ OSS Hub 当前在孵项目列表
---

<script setup>
import projects from '../.vitepress/data/projects.json'

const statusMap = {
  recruiting: { label: '🟡 寻找合伙人', class: 'status-recruiting' },
  active: { label: '🟢 活跃开发中', class: 'status-active' },
  incubating: { label: '🔵 孵化中', class: 'status-incubating' },
  graduated: { label: '✅ 已毕业', class: 'status-graduated' },
}

function getStatus(type) {
  return statusMap[type] || { label: type, class: '' }
}

function renderMarkdown(text) {
  // Simple markdown link parser: [text](url) -> <a href="url">text</a>
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
}

// 将项目按类别分组
const graduatedProjects = projects.filter(p => p.status_type === 'graduated')
const activeProjects = projects.filter(p => p.status_type === 'active')
const incubatingProjects = projects.filter(p => p.status_type === 'incubating' || p.status_type === 'recruiting')
</script>

# 孵化大厅

这里是所有通过公开 RFC 评审、正在 I++ OSS Hub 孵化的开源项目。每个项目都在真实工程化环境中持续演进。

## 🎓 毕业项目

<div v-if="graduatedProjects.length > 0">
  <p class="category-desc">已经完成孵化，独立运营的成熟项目</p>
  <div class="project-grid">
    <div
      v-for="project in graduatedProjects"
      :key="project.name"
      class="project-card"
    >
      <div class="card-header">
        <a :href="project.repo_link" target="_blank" rel="noopener noreferrer" class="project-name">
          {{ project.name }}
          <svg class="ext-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        <span :class="['status-badge', getStatus(project.status_type).class]">
          {{ getStatus(project.status_type).label }}
        </span>
      </div>
      <p class="project-desc" v-html="renderMarkdown(project.description)"></p>
      <div class="tag-list">
        <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </div>
  </div>
</div>

## 🥚 孵化中

<div v-if="incubatingProjects.length > 0">
  <p class="category-desc">新立项或正在寻找合伙人的项目</p>
  <div class="project-grid">
    <div
      v-for="project in incubatingProjects"
      :key="project.name"
      class="project-card"
    >
      <div class="card-header">
        <a :href="project.repo_link" target="_blank" rel="noopener noreferrer" class="project-name">
          {{ project.name }}
          <svg class="ext-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        <span :class="['status-badge', getStatus(project.status_type).class]">
          {{ getStatus(project.status_type).label }}
        </span>
      </div>
      <p class="project-desc" v-html="renderMarkdown(project.description)"></p>
      <div class="tag-list">
        <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </div>
  </div>
</div>

## 🚀 活跃开发中

<div v-if="activeProjects.length > 0">
  <p class="category-desc">正在积极开发和迭代的项目</p>
  <div class="project-grid">
    <div
      v-for="project in activeProjects"
      :key="project.name"
      class="project-card"
    >
      <div class="card-header">
        <a :href="project.repo_link" target="_blank" rel="noopener noreferrer" class="project-name">
          {{ project.name }}
          <svg class="ext-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        <span :class="['status-badge', getStatus(project.status_type).class]">
          {{ getStatus(project.status_type).label }}
        </span>
      </div>
      <p class="project-desc" v-html="renderMarkdown(project.description)"></p>
      <div class="tag-list">
        <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </div>
  </div>
</div>

<div class="apply-cta">
  <p>💡 <strong>想孵化你的 Idea？</strong></p>
  <p>阅读<a href="/ippclub-oss-hub/guide/rfc-guide">《如何提交入孵申请》</a>，在 GitHub 提交一份 RFC 提案，俱乐部将在一周内回复评估结果。</p>
</div>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.25rem;
  margin: 1.5rem 0 2.5rem;
}

@media (max-width: 640px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}

.category-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 0.5rem;
  color: var(--vp-c-text-1);
  border-bottom: 2px solid var(--vp-c-brand-1);
  padding-bottom: 0.5rem;
}

.category-desc {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0;
}

.project-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  background: var(--vp-c-bg-soft);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.15s ease;
}

.project-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 4px 20px var(--vp-c-brand-soft);
  transform: translateY(-3px);
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

.project-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: color 0.2s;
}

.project-name:hover {
  color: var(--vp-c-brand-2);
  text-decoration: underline;
}

.ext-icon {
  opacity: 0.6;
  flex-shrink: 0;
}

.status-badge {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
}

.status-recruiting {
  background: rgba(234, 179, 8, 0.12);
  color: #ca8a04;
  border: 1px solid rgba(234, 179, 8, 0.3);
}

.dark .status-recruiting {
  color: #fbbf24;
  background: rgba(251, 191, 36, 0.1);
  border-color: rgba(251, 191, 36, 0.25);
}

.status-active {
  background: rgba(0, 208, 132, 0.1);
  color: #059669;
  border: 1px solid rgba(0, 208, 132, 0.3);
}

.dark .status-active {
  color: #00d084;
  background: rgba(0, 208, 132, 0.08);
}

.status-incubating {
  background: rgba(59, 130, 246, 0.1);
  color: #2563eb;
  border: 1px solid rgba(59, 130, 246, 0.25);
}

.dark .status-incubating {
  color: #60a5fa;
}

.status-graduated {
  background: rgba(107, 114, 128, 0.1);
  color: #4b5563;
  border: 1px solid rgba(107, 114, 128, 0.2);
}

.project-desc {
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  margin: 0 0 1rem;
}

.project-desc :deep(a) {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}
.project-desc :deep(a):hover {
  color: var(--vp-c-brand-2);
  text-decoration: underline;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tag {
  font-size: 0.72rem;
  font-family: var(--vp-font-family-mono);
  font-weight: 500;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  border: 1px solid rgba(0, 208, 132, 0.2);
  letter-spacing: 0.02em;
}

.apply-cta {
  margin-top: 2.5rem;
  padding: 1.25rem 1.5rem;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  opacity: 0.9;
}

.apply-cta p {
  margin: 0.25rem 0;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}

.apply-cta a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.apply-cta a:hover {
  color: var(--vp-c-brand-2);
}
</style>
