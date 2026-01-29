# 贡献指南

感谢你对古诗背诵小程序的关注！我们欢迎任何形式的贡献。

## 🤝 如何贡献

### 报告 Bug

如果你发现了 Bug，请：
1. 在 [Issues](https://github.com/cornelltrivelpie-ai/poem-learning/issues) 页面搜索是否有类似问题
2. 如果没有，创建新的 Issue，包含以下信息：
   - Bug 描述
   - 复现步骤
   - 预期行为
   - 实际行为
   - 截图（如果有）
   - 微信开发者工具版本
   - 操作系统

### 提出新功能

如果你有新功能建议，请：
1. 搜索 Issues 确认是否已有人提出
2. 创建新的 Issue，详细描述：
   - 功能描述
   - 使用场景
   - 实现建议（可选）
   - 优先级

### 提交代码

如果你想贡献代码，请按照以下步骤：

#### 1. Fork 项目
点击 GitHub 页面右上角的「Fork」按钮

#### 2. 克隆仓库
```bash
git clone https://github.com/YOUR_USERNAME/poem-learning.git
cd poem-learning
```

#### 3. 创建分支
```bash
git checkout -b feature/your-feature-name
```

#### 4. 进行开发
- 遵循现有代码风格
- 添加必要的注释
- 确保代码通过测试

#### 5. 提交代码
```bash
git add .
git commit -m "feat: 添加新功能描述"
```

#### 6. 推送分支
```bash
git push origin feature/your-feature-name
```

#### 7. 创建 Pull Request
- 访问原项目页面
- 点击「Pull requests」
- 点击「New pull request」
- 选择你的分支
- 填写 PR 描述
- 提交等待审核

## 📝 代码规范

### 命名规范
- 文件名：小写，单词间用连字符分隔（如 `poem-learning.js`）
- 变量名：驼峰命名法（如 `reviewCount`）
- 常量：大写，单词间用下划线分隔（如 `REVIEW_INTERVALS`）

### 注释规范
```javascript
/**
 * 根据艾宾浩斯算法判断是否需要复习
 * @param {Object} record - 学习记录
 * @returns {boolean} 是否需要复习
 */
function needsReviewToday(record) {
  // ...
}
```

### Git 提交信息规范

使用语义化提交信息：

- `feat`: 新功能
- `fix`: 修复 Bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 重构代码
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建工具或辅助工具的变动

示例：
```
feat: 添加背诵测试模式
fix: 修复复习时间计算错误
docs: 更新 README 文档
```

## 🎯 贡献方向

以下是我们特别欢迎的贡献方向：

### 1. 古诗数据
- [ ] 补充更多古诗数据
- [ ] 完善译文和注释
- [ ] 添加古诗词音频链接
- [ ] 分类整理（按主题、作者、年级）

### 2. 功能开发
- [ ] 背诵测试模式
- [ ] 学习统计图表
- [ ] 自定义学习计划
- [ ] 古诗搜索功能

### 3. UI/UX 优化
- [ ] 改进页面布局
- [ ] 优化交互体验
- [ ] 适配不同屏幕尺寸
- [ ] 添加动画效果

### 4. 文档
- [ ] 完善用户手册
- [ ] 添加代码注释
- [ ] 编写测试用例
- [ ] 更新开发文档

### 5. 国际化
- [ ] 支持繁体中文
- [ ] 支持英文界面

## 📋 开发流程

### 开发前
1. 阅读 [README.md](README.md) 了解项目概况
2. 阅读 [DEVELOPMENT.md](DEVELOPMENT.md) 了解技术架构
3. 查看 [Issues](https://github.com/cornelltrivelpie-ai/poem-learning/issues) 寻找可贡献的任务
4. 在 Issue 中留言表示你要负责这个任务

### 开发中
1. 遵循代码规范
2. 添加必要的注释
3. 测试功能是否正常
4. 更新相关文档

### 开发后
1. 提交代码
2. 创建 Pull Request
3. 等待代码审核
4. 根据反馈修改代码
5. PR 合并后删除分支

## 🧪 测试

提交代码前，请确保：
- [ ] 代码在微信开发者工具中正常运行
- [ ] 新功能测试通过
- [ ] 没有引入新的 Bug
- [ ] 代码格式符合规范
- [ ] 相关文档已更新

## 📧 联系方式

如有问题，请通过以下方式联系：
- 提交 [Issue](https://github.com/cornelltrivelpie-ai/poem-learning/issues)
- 发送邮件

## 📄 许可证

通过贡献代码，你同意你的代码将基于 MIT License 开源。

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者！

---

*最后更新：2026-01-30*
