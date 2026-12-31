# 猴子爬树

手机网页小游戏。选一个无厘头英雄，在 4 棵树之间爬上爬下，画面会自动持续上升；躲开刺枝和毛毛虫，收集香蕉，看能爬多高。纯前端、零依赖、可离线。

## 怎么玩

- **↑** 按住向上爬；**↓** 向下
- **← / →** 跳到相邻的树
- **画面会自动持续上升**：停着不动或爬得太慢，会慢慢滑出屏幕底部；越往上，画面滚得越快
- 红色带刺的枝：碰到掉一颗心，并被弹下去
- 毛毛虫会随机从屏幕下方爬到树上，碰到掉一颗心
- 🍌 香蕉：+1，结算时每根 +10 分
- ❤️ 爱心：回一颗心（满血时换成香蕉）
- 掉出屏幕底部，或三颗心全掉完，游戏结束
- 最终分数 = 最高高度（米） + 香蕉数 × 10

高度换算：20px = 1m。

## 英雄

34 个英雄，每个都有 **速度 / 弹跳 / 幸运**：

- 速度：影响爬树速度
- 弹跳：影响跳树速度
- 幸运：影响香蕉和爱心的生成数量

英雄列表在 `game.js` 顶部的 `HEROES` 数组里，可以继续加。

## 本地预览

```bash
cd monkey-climb
python -m http.server 8766
```

打开 `http://localhost:8766/`，建议用手机竖屏看。

## 上线到 GitHub Pages

和之前 `daily-quest` 的流程一样：把整个文件夹里的文件上传到一个公开仓库，`Settings → Pages` 里选 `Deploy from a branch`，分支 `main`，目录 `/ (root)`，保存后等待构建。

本游戏是纯静态文件，不需要服务器；记录保存在浏览器 `localStorage`，键名 `monkey-climb-v1`。

## 以后更新

发布新版本后，把 `sw.js` 里的 `CACHE_NAME` 从 `monkey-climb-v2` 改成 `monkey-climb-v3`，避免手机读到旧缓存。

## 调试

在网址后加 `?debug=1` 会暴露 `window.__mc`，里面有 `state()`、`start()`、`tick(ms)`、`press/release`、`injectObstacle`、`injectPickup`、`injectCaterpillar` 等测试入口（仅用于调试，正常游玩不需要）。

## 文件

- `index.html`：页面结构
- `style.css`：界面和动效
- `game.js`：英雄数据、游戏逻辑、Canvas 渲染
- `manifest.json` / `sw.js` / `icon-*.png`：PWA 安装与离线缓存
