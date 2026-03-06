# 快速部署到 Vercel - 3 分钟完成

## 📌 快速开始

### 1️⃣ 创建 GitHub 仓库
1. 访问 [GitHub](https://github.com/new) 创建新仓库
2. 仓库名：`ai-image-generator`（随意）
3. 记录仓库地址：`https://github.com/你的用户名/ai-image-generator.git`

### 2️⃣ 推送代码
在项目目录执行：
```bash
cd /workspace/projects

# 替换下面的地址为你的仓库地址
git remote add origin https://github.com/你的用户名/ai-image-generator.git
git branch -M main
git push -u origin main
```

### 3️⃣ 部署到 Vercel
1. 访问 [vercel.com](https://vercel.com) 并用 GitHub 登录
2. 点击 `Add New` → `Project`
3. 选择你的 `ai-image-generator` 仓库
4. 点击 `Deploy`（默认配置即可）
5. 等待 2-3 分钟，完成！🎉

---

## 🌐 访问你的网站

部署完成后，Vercel 会提供一个 URL：
```
https://ai-image-generator-xxx.vercel.app
```

---

## ✅ 部署成功后做什么

1. 访问你的网站 URL
2. 测试图片生成功能
3. 确保所有功能正常

---

## 🐛 遇到问题？

查看详细文档：`VERCEL_DEPLOYMENT_GUIDE.md`

常见问题：
- **构建失败**：检查 GitHub 代码是否正确推送
- **API 错误**：查看 Vercel 函数日志
- **图片无法显示**：已配置远程域名，应该没问题

---

## 💡 下一步

- 绑定自定义域名
- 配置环境变量（如需要）
- 启用自动 HTTPS

---

**就这么简单！开始部署吧！** 🚀
