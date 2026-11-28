# 65tiankehan.github.io · 个人主页

花季-微念的个人主页（用户站，GitHub Pages）。纯静态：一个 `index.html` + 三份设计令牌 CSS + 一份站点 CSS + 一小段脚本，没有构建步骤、没有依赖、没有第三方统计。

## 结构

```
index.html              单页：关于 / 项目 / 技术 / 站点索引
assets/site.css         站点样式（版式、卡片、深色模式、动效）
assets/site.js          主题切换、入场动画、导航高亮
assets/icon.svg         站点图标（品牌标记）
assets/shots/           Tengri Desk 图标与界面截图
assets/vendor/          iOS 26 Design System 设计令牌（原样拷贝，MIT）
```

## 设计语言

视觉沿用 [iOS 26 Design System](https://github.com/seunghan91/ios26-design-system)（MIT，Copyright © 2026 Dcode Labs / Seunghan Kim）的公开令牌：

- `assets/vendor/tokens.css` — 79 个颜色变量 × 浅色/深色（含高对比度变体）、字号/行高/字距阶梯、间距 8pt 栅格、材质模糊半径
- `assets/vendor/materials.css` — Liquid Glass 材质类（`material-chrome/thick/regular/thin/ultrathin`）
- `assets/vendor/typography.css` — SF Pro 排版类（`text-large-title` … `text-caption2`）

三份文件为**原样拷贝**，仅在文件头追加来源注释，数值一个没改。站点自身的改动都在 `assets/site.css`，遵守两条约束：

1. 玻璃只用在导航层（吸顶栏、Hero 信息卡），正文与按钮用实色 —— 避免 glass-on-glass 把对比度糊掉；
2. 深色模式同时支持 `prefers-color-scheme` 与手动 `data-theme`，并保留 `prefers-contrast: more` 的降级（关模糊、加深描边与文字）。

## 本地预览

```powershell
# 任选其一
npx serve .          # 或
python -m http.server 8080
```

直接双击 `index.html` 也能看，只是 `file://` 下部分浏览器会限制 `localStorage`（主题选择不会记住）。

## 内容口径

- 项目卡片上的数字（界面语言数、单元测试条数）对应仓库里的真实状态，改版时与 `tengriqaghan` 的交接文档同步；
- 不写用户量、下载量、评分这类无法自查的数字；
- 站点自身不接入任何统计/埋点脚本，也不设 Cookie。

## 许可

站点代码（`index.html`、`assets/site.css`、`assets/site.js`）随仓库公开；`assets/vendor/` 下的三份令牌 CSS 版权归 Dcode Labs，按 MIT 许可使用；`assets/shots/` 下的截图与图标是 Tengri Desk 的产品素材。
