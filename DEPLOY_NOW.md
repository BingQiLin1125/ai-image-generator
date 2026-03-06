# 🚀 立即部署到 Cloudflare Pages

## 快速开始（3 步完成）

### 步骤 1️⃣：推送到 GitHub（2 分钟）

```bash
cd /workspace/projects

# 1. 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/ai-image-generator.git

# 2. 推送代码
git branch -M main
git push -u origin main
```

**如果提示需要认证**：
- 使用 GitHub Personal Access Token
- 或配置 SSH 密钥

### 步骤 2️⃣：在 Cloudflare Pages 部署（3 分钟）

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 点击 **"Workers & Pages"** → **"Create application"**
3. 选择 **"Pages"** → **"Connect to Git"**
4. 选择 `ai-image-generator` 仓库
5. 配置：
   ```
   Framework preset: Next.js
   Build command: pnpm run build
   Build output directory: .next
   ```
6. 点击 **"Save and Deploy"**

### 步骤 3️⃣：访问你的网站

等待 2-3 分钟后，访问：
```
https://ai-image-generator.pages.dev
```

**完成！** 🎉

---

## 📚 详细步骤

查看完整部署指南：**`CLOUDFLARE_DEPLOY_STEPS.md`**

包含：
- ✅ 详细的每个步骤
- ✅ 常见问题解决方案
- ✅ 高级配置选项
- ✅ 故障排查指南

---

## 🔧 重要提示

### 构建配置

**必须使用**：
```
Build command: pnpm run build
```

**不要使用**：
```
Build command: npm run build  ❌
Build command: yarn build       ❌
```

### 环境变量（可选）

如果遇到构建问题，添加：
```
NODE_VERSION: 18
```

### 必要文件

确保以下文件已提交到 Git：
- ✅ `package.json`
- ✅ `pnpm-lock.yaml`
- ✅ `next.config.ts`
- ✅ `.nvmrc` (指定 Node 18)
- ✅ `src/` 目录

---

## ❓ 遇到问题？

### 构建失败

1. 查看 Cloudflare 构建日志
2. 确认构建命令是 `pnpm run build`
3. 检查 `pnpm-lock.yaml` 是否已提交

### API 返回 500

1. 查看 Functions 日志
2. 检查网络连接
3. 确认代码中的错误处理

### 图片无法显示

1. 检查 `next.config.ts` 中的图片域名配置
2. 确认 `*.tos.coze.site` 已添加

---

## 📞 获取帮助

详细文档：**`CLOUDFLARE_DEPLOY_STEPS.md`**

---

**现在就开始部署吧！** 🚀
