# NES Donkey Kong - Web Game

一个完全独立实现的NES大金刚网页游戏版本，100%自己编写代码。

## 🎮 功能特性

- **完整的物理引擎** - 重力、速度、碰撞检测
- **NES风格像素艺术** - 256x240分辨率，精确像素精灵
- **敌人AI系统** - Barrel滚动，Fire漂浮
- **Web Audio音效** - 5种游戏音效合成
- **完整游戏状态** - Title、Playing、Dying、GameOver、LevelComplete
- **原汁原味玩法** - 6层平台、9条梯子、敌人躲避

## 🎯 游戏操作

- **←/→** - 移动
- **Space/↑** - 跳跃
- **↑/↓** - 爬梯
- **Enter** - 开始/继续

## 🏗️ 项目结构

```
nes-donkey-king2/
├── index.html          - HTML5 Canvas基础
├── game-engine.js      - 物理引擎 & 游戏核心逻辑
├── sprites.js          - 像素精灵数据 & 渲染系统
├── audio.js            - Web Audio音效系统
├── main.js             - 游戏循环 & UI
└── README.md           - 本文件
```

## 📊 代码统计

- **总代码量**: 21.1 KB (845行)
- **game-engine.js**: 329行 (4类, 物理/碰撞/AI)
- **sprites.js**: 196行 (像素数据 & 渲染)
- **audio.js**: 128行 (5种音效)
- **main.js**: 192行 (游戏循环)

## 🚀 在线玩

访问 [GitHub Pages](https://wayzha.github.io/nes-donkey-king2/)

## 💻 本地运行

```bash
# 使用Bun
bun serve . --port 8000

# 或用Python
python -m http.server 8000

# 或用Node.js
npx http-server
```

然后打开 http://localhost:8000

## 🛠️ 实现细节

### 物理引擎
- 重力加速度: 0.3
- 跳跃力: -6
- 移动速度: 1.5
- 爬梯速度: 1.2

### 碰撞系统
- AABB (Axis-Aligned Bounding Box)
- bounds()方法计算边界
- intersects()方法检测碰撞

### 敌人AI
- **Barrel**: 在平台上滚动，掉落到下层
- **Fire**: 在底部漂浮，左右移动

### 配色
使用标准NES 16色调色板:
- 黑#000000, 白#FFFFFF, 红#E00000
- 蓝#0000FF, 橙#FF8000, 青#00FFFF
- 灰#808080, 洋红#FF00FF

## 📝 许可证

MIT License

## 👨‍💻 作者

独立实现 - 2026年

---

**这是一个完全原创的NES大金刚网页游戏实现，不依赖任何游戏框架。**
