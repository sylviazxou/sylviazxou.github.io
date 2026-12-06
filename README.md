# Sylvia Ou — Personal Site V1

一个刻意保持简单、可逐步扩展的 Hugo + PaperMod 个人网站：Posts、轻量标签、时间归档、About、RSS，以及 GitHub Pages 自动构建。

## 本地预览

需要 Hugo `0.171.1` 或兼容的新版本。PaperMod 已以固定版本保存在 `themes/PaperMod/`，无需额外下载。

```bash
hugo server -D
```

浏览器打开 `http://localhost:1313/`。`-D` 会同时显示草稿；正式构建使用 `hugo --gc --minify`。

## 写一篇文章

```bash
hugo new content posts/my-first-post.md
```

编辑生成的 Markdown，将 `draft: true` 改为 `false` 后才会进入正式构建。标签直接写在文章顶部的 `tags` 列表里，不需要提前创建。

## 常用维护

- 页眉站名、首页大标题、作者、首页一句话、菜单：`hugo.yaml`（各自只维护一处）
- About：`content/about.md`
- 文章：`content/posts/`
- 新文章模板：`archetypes/posts.md`
- 主题更新：用新版 PaperMod 替换 `themes/PaperMod/`（更新后先本地构建检查，并记录所用提交）

RSS 地址为 `https://sylviazxou.github.io/index.xml`。

首页只展示 `content/posts/` 下的文章。Technology、Culture 等分类直接作为文章标签使用；未来需要 Books、Projects 或其他作品类型时，可以新增独立内容目录和导航，不必迁移现有文章。

## GitHub Pages

网站托管在 `sylviazxou/sylviazxou.github.io`，推送到 `main` 后，GitHub Actions 会自动构建并发布。

首次部署或 Actions 无法发布时，在仓库 **Settings → Pages** 中确认 Source 为 **GitHub Actions**。

每次公开新内容前，请检查文章、Git 历史和媒体文件中是否含有不应公开的信息。

