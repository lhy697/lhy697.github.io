# 刘浩宇 · Harry Liu

使用 Astro 构建的静态个人网站。项目和知识库来自 `src/content/` 下的 Markdown 文件。

```bash
npm ci
npm run dev
npm run build
npm run check
npm run preview
```

全文搜索索引在构建时生成，使用 `npm run preview` 体验完整站点。新增技术笔记时，可参考 `src/content/notes/cache-paths.md` 的元数据。项目展示顺序在 `src/site.ts`。

## GitHub Pages

仓库的 Pages 发布来源设为 GitHub Actions 后，推送 `main` 会运行 `.github/workflows/deploy.yml`。工作流会自动使用 GitHub Pages 提供的域名与路径前缀。其他静态托管可用 `SITE_URL` 和 `SITE_BASE` 指定站点地址与路径前缀，发布 `dist/`。

## 视觉参考

- [MotionSites](https://motionsites.org/motion) 的滚动与悬停动效分类启发了首页滚动入场的节奏。
- [React Bits Glare Hover](https://reactbits.dev/animations/glare-hover) 和 [Aceternity UI Spotlight](https://ui.aceternity.com/components/spotlight) 启发了首图的跟随光斑。实现使用 Astro、CSS 和 GSAP。
- [Uiverse](https://uiverse.io/?trk=public_post_main-feed-card-text) 的纯 CSS 按钮与悬停反馈启发了按钮交互。
- [threejs.cc 的 PC Build Lab](https://threejs.cc/en/item/pc-build-lab-threejs/) 启发了首图的分层爆炸视图。新版首图为 ImageGen 生成的概念插图，主题为「浅蓝白背景下由蓝色数据线路连接的等轴测推理模块」。

- [Tri Dao](https://tridao.me/)、[Ion Stoica](https://people.eecs.berkeley.edu/~istoica/)、[Matei Zaharia](https://people.eecs.berkeley.edu/~matei/) 与[宋韩](https://hanlab.mit.edu/songhan)的主页用于参考身份、研究和项目的阅读顺序。
