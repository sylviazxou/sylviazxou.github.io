# Personal Gallery & Working Studio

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
| Exhibitions | `/gallery/` 展示全部公开专题。首页最多展示两个 `featured: true` 的专题，按 `weight` 排列。 |
| Collections | `/index/` 组织全部公开作品，可全文搜索，按类型、状态、标签和展览筛选。首页最多展示六件作品，精选作品在前。 |
| New ideas and perspectives | 从同一作品库取最近发表或更新的四项，按 `lastmod` 排序，未填时使用发表日期。 |

`work_type` 描述体裁，`status` 描述进度（Seed、In Progress、Completed）。成熟的 Idea 可以在原文件改成 Essay 或 Project。保留文件地址及 `date`，更新 `lastmod` 即可。标签 `tags` 自动生成浏览页。

## 策展与关联

在作品里填写 `collections: [my-exhibition]`，专题页和作品页会自动互相链接。专题 ID 是专题的文件名，或使用 `index.md` 时的文件夹名。Research 与 Note 默认在专题的 Research & Working Notes，其他作品在 Selected Works。专题的 `selected_works` 可将指定作品提到 Selected Works 前面，按列表顺序呈现。

`selected_works` 和 `related_works` 填 Hugo 内容路径，例如 `["/posts/my-note"]`。`related_collections` 例如 `["/collections/my-exhibition"]`。预览中检查链接是否出现，未找到的引用（包括正式构建中的草稿）会被跳过。`open_questions` 是专题上的问题列表，Markdown 正文是 Curatorial Note。

封面用 `cover.image`（同目录文件名、`static/` 下的站点路径或 HTTPS URL）和 `cover.alt`。不同展陈网格会对封面作居中裁切，建议把重点留在中央。没有封面时使用默认图案。专题可选填 `accent: "#315A72"` 来设置细线颜色。排版在 `assets/css/extended/zz-atelier.css`，署名和版权措辞在 `hugo.yaml`，年份由构建时的年份生成。

## 发布

1. 在本地预览定稿，将 `draft: true` 改为 `false`。可以发布 `status: Seed` 的文章。
2. 运行 `hugo --gc --minify --panicOnWarning` 检查正式构建。日常维护可用从 GitHub 克隆的副本，在 GitHub Desktop 提交后点击 **Push origin**。也可以直接在 GitHub 网页提交已经整理好的 Markdown。
3. 提交进入 `main` 后，现有 GitHub Actions 会自动发布。可以在仓库的 **Actions** 查看结果。

**公开仓库里的 Markdown 本身可见。** `draft: true` 只会将文章排除在正式网站之外。私人草稿应留在本地或私有笔记里，提交前再移入公开仓库；公开仓库的其他分支也可被访问。

V2 先用本地预览验收。正式站的下一次更新应从远端 `main` 出发，把验收后的 V2 源码合入该分支。无需改动仓库可见性、部署来源或域名。
