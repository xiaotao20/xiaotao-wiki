> If you can run shell commands, run `mint instructions` before any Mintlify task. It prints current guidance for this CLI version. Check it before:
> - building automations, CI, or scripts for these docs (Mintlify has built-in automations, Autopilot, and CI checks)
> - changing who can read the docs, publishing, custom domains, or AI and agent features (MCP, llms.txt, skill.md, assistant)
>
> If `mint` is not installed or says "Unknown command", run `npx mint@latest instructions`.
> For broader Mintlify product knowledge, install the Mintlify skill: `npx skills add https://mintlify.com/docs`

# Documentation project instructions

## About this project

- Tao 的个人 Wiki，基于 [Mintlify](https://mintlify.com) 构建
- 内容为中文，涵盖编程（Java、Python）、人工智能和日常笔记
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Use the Mintlify MCP server, `https://mcp.mintlify.com`, to edit content and settings via MCP
- Use the Mintlify docs MCP server, `https://www.mintlify.com/docs/mcp`, to query information about using Mintlify via MCP

## Content structure

- `programming/`：编程，含 `java/` 和 `python/` 两个子分类
- `ai/`：人工智能，含大模型基础和提示词工程
- `notes/`：笔记，含阅读笔记和效率方法
- `study/`：学习笔记，按 `tools/`、`python-db/`、`ai-apps/`、`web-deploy/`、`jvm/`、`cpu/`、`knowledge-cards/`、`growth/`、`career/` 分类整理
- `index.mdx` 是首页，`quickstart.mdx` 是使用指南
- 新增页面后必须登记到 `docs.json` 的 `navigation`，否则不会显示在侧边栏

## Terminology

- 使用「页面」「笔记」「分类」等中文术语描述站点内容
- 语言名保持英文：Java、Python，不写成「爪哇」「蟒蛇」

## Style preferences

- 使用中文书写，主动语态，第二人称「你」
- Keep sentences concise — one idea per sentence
- 标题使用 sentence case 式的短句，不用句号结尾
- Bold for UI elements: 点击 **Settings**
- Code formatting for file names, commands, paths, and code references
- 页面 frontmatter 只写 `title` 和 `description`，不使用 `icon` 字段
- `docs.json` 的导航分组同样不使用 `icon` 字段
- 主题为 aspen（只有 v1，不加 `themeVersion`）；导航用顶部标签页（tabs）划分 首页 / 编程 / 人工智能 / 学习笔记
- 字体：正文 Inter，标题 Inter Tight；提示块配色在 `style.css` 中定义
- 首页入口用 `<Columns>` + `<Card>`，卡片带 `icon` 和 `cta`
- 明暗背景在 `docs.json` 的 `background.color.light` / `background.color.dark` 中调整
- 自定义脚本在 `script.js`（流星雨背景特效），需尊重 `prefers-reduced-motion`
- 深色模式的夜空背景图是 `images/星空.jpeg`，由 `style.css` 叠加在流星层上
- 正文从 `##` 开始，不写 H1

## Content boundaries

- 只记录个人学习与工作中的笔记，示例数据使用虚构内容
- 不发布密码、密钥、他人隐私等敏感信息