# Sylvia Ou's Museum

Hugo 0.171.1 + PaperMod。作品和写作统一放在 `content/posts/`，专题说明放在 `content/collections/`。既有文章地址、归档和 RSS 地址保持兼容。

## 写作与实时预览

在站点目录运行以下命令，再打开终端显示的本地网址。保存 Markdown 后浏览器会自动刷新。

```sh
hugo server -D --disableFastRender
hugo new content --kind note posts/my-note.md
hugo new content --kind collection collections/my-exhibition/index.md
```

把 `note` 换成 `project`、`research`、`essay` 或 `journal` 即可选择对应模板。若文章有图片，可以将 `posts/my-note.md` 写成 `posts/my-note/index.md` 并把图片放在同一目录。模板里的建议标题和可选字段都可以删除。

## 内容会出现在哪里

| 视图 | 规则 |
| --- | --- |
| Exhibitions | 在专题或作品里设置 `featured: true`。首页与 `/gallery/` 按 `weight` 策展排序。 |
| Collections | 给 `content/posts/` 中的作品填写一个 `museum_domain`，例如 `museum_domain: Machine Learning`。首页按名称生成并排列领域。每个领域内按发表日期倒序展示，多个条目会轮换。`/index/` 仍可搜索和筛选全部公开作品。 |
| New Ideas & Perspectives | 首页自动选取 `content/posts/` 中最近发表的四项。|

Living Index 的折叠目录使用同一份内容。若某个展厅暂无条目，首页提供对应档案链接。可用 `museum_home: false` 将一篇文章从首页隐藏，同时保留文章、档案和 RSS。

`work_type` 描述体裁，`status` 描述进度（Seed、In Progress、Completed）。成熟的 Idea 可以在原文件改成 Essay 或 Project。保留文件地址及 `date`，更新 `lastmod` 即可。标签 `tags` 自动生成浏览页。

## 策展与关联

在作品里填写 `collections: [my-exhibition]`，专题页和作品页会自动互相链接。专题 ID 是专题的文件名，或使用 `index.md` 时的文件夹名。Research 与 Note 默认在专题的 Research & Working Notes，其他作品在 Selected Works。专题的 `selected_works` 可将指定作品提到 Selected Works 前面，按列表顺序呈现。

`selected_works` 和 `related_works` 填 Hugo 内容路径，例如 `["/posts/my-note"]`。`related_collections` 例如 `["/collections/my-exhibition"]`。预览中检查链接是否出现，未找到的引用（包括正式构建中的草稿）会被跳过。`open_questions` 是专题上的问题列表，Markdown 正文是 Curatorial Note。

封面用 `cover.image`（同目录文件名、`static/` 下的站点路径或 HTTPS URL）和 `cover.alt`。首页可用 `cover.ratio` 指定 `wide`、`portrait`、`square` 或 `strip`。首页没有封面的条目以纯文字呈现。内页使用既有封面规则。专题可选填 `accent: "#315A72"` 来设置细线颜色。首页排版在 `assets/css/museum-type.css`，版面在 `assets/css/museum-entrances.css`，署名和版权措辞在 `hugo.yaml`，年份由构建时的年份生成。

## 发布

1. 在本地预览定稿，将 `draft: true` 改为 `false`。可以发布 `status: Seed` 的文章。
2. 运行 `hugo --gc --minify --panicOnWarning` 检查正式构建。日常维护可用从 GitHub 克隆的副本，在 GitHub Desktop 提交后点击 **Push origin**。也可以直接在 GitHub 网页提交已经整理好的 Markdown。
3. 提交进入 `main` 后，现有 GitHub Actions 会自动发布。可以在仓库的 **Actions** 查看结果。

**公开仓库里的 Markdown 本身可见。** `draft: true` 只会将文章排除在正式网站之外。私人草稿应留在本地或私有笔记里，提交前再移入公开仓库；公开仓库的其他分支也可被访问。

## 切换入口

在 `hugo.yaml` 的 `params` 中设置 `museumEntrance: living-index` 或 `museumEntrance: orbital`，再本地预览。两种入口使用同一套内容与展厅。

首页以 Living Index 为默认入口。排版、响应式规则与交互说明见 [DESIGN.md](DESIGN.md) 和 [design/TYPOGRAPHY.md](design/TYPOGRAPHY.md)。
