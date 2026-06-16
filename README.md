# 小黑的知识星球

一个以“小男孩知识 IP”为主角的单页介绍站。

这个仓库已经从原来的“小黑手绘配图 skill”叙事，切换为新的 `知识型 IP 官方介绍站` 项目。当前版本的目标很直接：

- 让普通粉丝第一眼知道这个角色是谁
- 讲清楚他会分享什么内容
- 用一个清爽、可持续扩展的官网入口承接后续更新

![首页主视觉](assets/xiaohei-boy-cutout.png)

## 当前定位

这个角色不是冷冰冰的工具，也不是一本正经的老师。

他更像一个会先理解、再解释的少年知识伙伴，主要围绕三类内容展开：

- `AI 入门`
- `效率方法`
- `有趣新知识`

官网首发版会先聚焦“角色介绍”，不追求复杂功能，不做多页内容系统，不做后台。

## 本地启动

```bash
npm install
npm run dev
```

默认开发地址：

```text
http://localhost:5173
```

构建生产包：

```bash
npm run build
```

## 项目结构

```text
.
├─ assets/
│  ├─ ian-wechat-qr.jpg
│  ├─ xiaohei-boy-chromakey.png
│  └─ xiaohei-boy-cutout.png
├─ docs/
│  └─ superpowers/
│     └─ specs/
│        └─ 2026-06-16-xiaohei-ip-website-design.md
├─ examples/
│  └─ ...
├─ ian-xiaohei-illustrations/
│  └─ ...
├─ src/
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ styles.css
├─ index.html
├─ package.json
└─ vite.config.ts
```

## 仓库说明

### 1. 官网工程

根目录下的 `src/`、`index.html`、`package.json`、`vite.config.ts` 是当前正在使用的官网项目入口。

### 2. 旧 skill 资料

`ian-xiaohei-illustrations/` 目录仍然保留，但它现在属于历史资料和参考资产，不再代表这个仓库的主叙事。

如果后续确认彻底拆分，可以把旧 skill 单独迁移到另一个仓库。

### 3. 设计文档

本次 IP 更换的设计方案已经记录在：

[2026-06-16-xiaohei-ip-website-design.md](C:/Users/朱斌/Desktop/code/github/ian-xiaohei-illustrations/docs/superpowers/specs/2026-06-16-xiaohei-ip-website-design.md:1)

## 当前页面包含

- `Hero 首屏`
- `角色介绍`
- `内容方向`
- `人设特点`
- `关注入口`

## 角色资产

当前已经整理出的可用透明角色素材：

- [xiaohei-boy-cutout.png](C:/Users/朱斌/Desktop/code/github/ian-xiaohei-illustrations/assets/xiaohei-boy-cutout.png:1)
  首页主视觉基础头像
- [xiaohei-boy-explain-cutout.png](C:/Users/朱斌/Desktop/code/github/ian-xiaohei-illustrations/assets/xiaohei-boy-explain-cutout.png:1)
  适合知识讲解、栏目标题、说明卡片
- [xiaohei-boy-recommend-cutout.png](C:/Users/朱斌/Desktop/code/github/ian-xiaohei-illustrations/assets/xiaohei-boy-recommend-cutout.png:1)
  适合推荐内容、CTA、关注引导
- [xiaohei-boy-study-cutout.png](C:/Users/朱斌/Desktop/code/github/ian-xiaohei-illustrations/assets/xiaohei-boy-study-cutout.png:1)
  适合学习主题、内容封面、专题页

每张透明图都保留了对应的 `*-chromakey.png` 源文件，便于后续继续编辑或重抠。

## 接下来可继续补的内容

- 更多角色姿态图
- 横版封面图
- 公众号 / 视频号 / 社媒入口
- 内容归档页
- 域名与部署配置

## License

MIT License. See [LICENSE](LICENSE).
