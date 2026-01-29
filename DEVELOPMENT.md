# 开发文档

## 技术架构

### 核心模块

#### 1. 艾宾浩斯算法模块 (`data/ebbinghaus.js`)

**作用**：计算古诗的复习时间间隔

**核心函数**：
- `needsReviewToday(record)`：判断某首诗今天是否需要复习
- `getTodayPoems(poems, records)`：获取今日需要复习的诗歌列表

**复习间隔**：
```javascript
const REVIEW_INTERVALS = [
  0,           // 第1次：立即复习
  20 * 60 * 1000,    // 第2次：20分钟后
  60 * 60 * 1000,    // 第3次：1小时后
  9 * 60 * 60 * 1000, // 第4次：9小时后
  1 * 24 * 60 * 60 * 1000, // 第5次：1天后
  2 * 24 * 60 * 60 * 1000, // 第6次：2天后
  6 * 24 * 60 * 60 * 1000, // 第7次：6天后
  31 * 24 * 60 * 60 * 1000 // 第8次：31天后
];
```

**算法逻辑**：
1. 根据上次复习时间 + 间隔时间计算下次复习时间
2. 对比下次复习时间与当前时间，判断是否到期
3. 返回今日需复习的古诗列表

#### 2. 存储模块 (`utils/storage.js`)

**存储结构**：
```javascript
// OpenID（用户标识）
STORAGE_KEY_OPENID: 'openid'

// 学习记录
STORAGE_KEY_LEARNING_RECORDS: 'learning_records'
```

**核心函数**：
- `getOpenid()` / `setOpenid(openid)`：用户标识管理
- `getLearningRecords()`：获取所有学习记录
- `saveLearningRecord(record)`：保存或更新学习记录
- `updateReviewCount(poemId)`：更新复习次数和时间

**数据格式**：
```javascript
{
  poemId: 1,
  reviewCount: 3,
  nextReviewIndex: 3,
  lastReviewTime: 1640899200000,
  createdAt: 1640899200000,
  updatedAt: 1640899200000
}
```

#### 3. 数据模块 (`data/poems.js`)

**古诗数据结构**：
```javascript
{
  id: 1,              // 唯一标识
  title: '咏鹅',      // 标题
  author: '骆宾王',   // 作者
  dynasty: '唐',      // 朝代
  content: [...],     // 内容数组（每句一个元素）
  translation: '',    // 白话译文
  notes: '',          // 注释说明
  grade: '一上'       // 适用年级
}
```

## 页面说明

### 1. 首页（pages/index）

**功能**：展示今日需要复习的古诗

**主要逻辑**：
```javascript
// 1. 获取用户 OpenID
const openid = getOpenid()

// 2. 获取学习记录
const records = getLearningRecords()

// 3. 计算今日需复习古诗
const todayPoems = await getTodayPoems(poems, records)

// 4. 完成复习，更新记录
await updateReviewCount(poemId)
```

### 2. 学习页（pages/learn）

**功能**：浏览和选择古诗进行学习

**主要逻辑**：
```javascript
// 1. 加载所有古诗
this.setData({ poems })

// 2. 获取已学习的古诗 ID 列表
const records = getLearningRecords()
const learnedIds = records.map(r => r.poemId)

// 3. 开始学习
await saveLearningRecord({
  poemId: id,
  reviewCount: 0,
  nextReviewIndex: 0
})
```

### 3. 详情页（pages/detail）

**功能**：显示古诗详情和复习按钮

**主要逻辑**：
```javascript
// 1. 根据 ID 获取古诗数据
const poem = poems.find(p => p.id === id)

// 2. 复习操作
const updatedRecord = await updateReviewCount(poemId)
// reviewCount++
// lastReviewTime = now
// nextReviewIndex++
```

### 4. 复习页（pages/review）

**功能**：展示复习列表（与首页功能类似）

**区别**：
- 首页强调"今日任务"
- 复习页强调"复习列表"

### 5. 进度页（pages/progress）

**功能**：展示学习进度和历史记录

**主要逻辑**：
```javascript
// 1. 统计已学习数量
const learnedCount = records.length

// 2. 格式化记录
const formattedRecords = records.map(r => {
  const poem = poems.find(p => p.id === r.poemId)
  return {
    id: r.poemId,
    title: poem ? poem.title : '未知',
    dateStr: formatDate(r.lastReviewTime)
  }
})
```

## 样式系统

### 全局样式（app.wxss）

**设计原则**：
- 统一的圆角：`border-radius: 16rpx`
- 统一的阴影：`box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08)`
- 主色调：`#4a90e2`（蓝色）
- 辅助色：渐变紫色 `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`

### 卡片样式
```css
.poem-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}
```

### 按钮样式
```css
.btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border-radius: 50rpx;
  padding: 28rpx;
}
```

## 扩展指南

### 添加新古诗

编辑 `data/poems.js`，添加新的古诗对象：
```javascript
{
  id: 16,
  title: '新古诗标题',
  author: '作者',
  dynasty: '朝代',
  content: ['第一句', '第二句', ...],
  translation: '白话译文',
  notes: '注释说明',
  grade: '适用年级'
}
```

### 修改复习间隔

编辑 `data/ebbinghaus.js` 中的 `REVIEW_INTERVALS` 数组。

### 添加云同步功能

1. 在 `utils/storage.js` 中添加云数据库操作
2. 使用 `wx.cloud.database()` 进行数据同步
3. 添加登录页面获取 OpenID

### 添加背诵测试

1. 创建 `pages/test/` 目录
2. 显示古诗的空缺版本（挖空填词）
3. 用户输入后比对正确性
4. 记录测试成绩

## 性能优化

### 数据缓存
- 古诗数据可缓存到本地，避免重复加载
- 使用 `wx.setStorageSync` 存储常用数据

### 分页加载
- 当古诗数量较多时，实现分页或虚拟列表
- 使用 `wx.createSelectorQuery` 优化滚动性能

### 防抖节流
- 按钮点击事件添加防抖，防止重复提交
- 使用 `debounce` 函数优化用户交互

## 常见问题

### Q: 为什么用本地存储而不是云数据库？
A: 
- 本地存储无需服务器，部署简单
- 数据安全性更高
- 响应速度更快
- 适合个人学习场景

### Q: 如何实现多设备同步？
A:
- 需要添加云数据库支持
- 使用微信云开发或自建后端
- 实现 OpenID 绑定和数据同步

### Q: 如何增加更多古诗？
A:
- 直接编辑 `data/poems.js` 文件
- 保持数据结构一致
- 确保 ID 唯一

## 调试技巧

### 查看存储数据
```javascript
// 在控制台输入
wx.getStorageSync('learning_records')
```

### 清空学习记录
```javascript
wx.removeStorageSync('learning_records')
```

### 模拟时间（测试复习逻辑）
- 修改系统时间
- 或在代码中临时修改 `Date.now()` 返回值

## 部署清单

- [ ] 修改 `project.config.json` 中的 `appid`
- [ ] 测试所有页面功能
- [ ] 检查数据格式正确性
- [ ] 验证艾宾浩斯算法
- [ ] 提交审核

---

**文档版本**：v1.0
**最后更新**：2026-01-30
