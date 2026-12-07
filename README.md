# Tao

Tao 的个人知识库文档站，基于 [Mintlify](https://mintlify.com) 构建，记录编程、人工智能和日常笔记。

站点的视觉与交互参考了 [LangChain 文档](https://docs.langchain.com/oss/python/langchain/overview) 的实现方式：主题 `aspen`、顶部标签页导航、深海军蓝配色、Inter / Inter Tight 字体，以及自定义的提示块配色。

## 内容分类

导航按顶部标签分为四个部分：

- **首页**：入口介绍和使用指南
- **编程**：Java、Python 的学习笔记和代码示例
- **人工智能**：大语言模型基础、提示词工程
- **笔记**：阅读笔记、效率方法
- **学习笔记**：32 篇按主题整理的学习笔记（开发工具、Python 与数据库、AI 应用开发、Web 开发与部署、JVM、CPU、知识卡片、学习方法、求职与项目）

## 技术实现

- **框架**：Mintlify，页面为带 YAML frontmatter 的 MDX 文件
- **主题**：`aspen`（仅 v1，不配置 `themeVersion`）
- **配色**：主色 `#161F34`，浅色 `#7FC8FF`，深色 `#006DDD`；背景浅色 `#FFFFFF`、深色 `#030710`
- **字体**：正文 Inter，标题 Inter Tight，代码 IBM Plex Mono
- **导航**：`docs.json` 中的 `navigation.tabs` 定义顶部标签，每个标签下用 `groups` 组织侧边栏
- **自定义样式**：根目录的 `style.css` 会被自动加载，包含 Copy page 胶囊圆角、代码字体和提示块配色
- **自定义脚本**：`script.js` 提供流星雨背景特效，系统开启「减少动态效果」时自动关闭；深色模式还会叠加 `images/星空.jpeg` 夜空图

## 本地开发

安装 [Mintlify CLI](https://www.npmjs.com/package/mint)：

```bash
npm i -g mint
```

在仓库根目录（`docs.json` 所在目录）启动预览：

```bash
mint dev
```

访问 `http://localhost:3000` 查看效果。提交前建议运行：

```bash
mint validate
mint broken-links
```

## 目录约定

- 页面路径即 URL，例如 `programming/java/basics.mdx` 对应 `/programming/java/basics`
- 新增页面需登记到 `docs.json` 的 `navigation`，否则不会出现在侧边栏
- 编程内容放在 `programming/`，AI 内容放在 `ai/`，其他笔记放在 `notes/`
- 页面 frontmatter 只写 `title` 和 `description`，不使用 `icon` 字段

## 发布

推送到默认分支后，Mintlify 的 GitHub App 会自动部署。

## 资源

- [LangChain 文档（参考来源）](https://docs.langchain.com/oss/python/langchain/overview)
- [Mintlify 文档](https://mintlify.com/docs)
- [Mintlify 组件](https://mintlify.com/docs/components)