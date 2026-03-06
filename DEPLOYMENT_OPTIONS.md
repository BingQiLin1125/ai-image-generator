# 部署平台选择 - 国内访问友好方案

## 🌍 Vercel 在国内的访问情况

### ❌ Vercel 的问题

- **访问不稳定**：`*.vercel.app` 域名在国内经常被阻断或速度极慢
- **图片加载慢**：CDN 节点主要在国外，国内访问慢
- **偶发性无法访问**：受网络环境影响较大
- **GFW 影响**：可能会被防火墙限制

**结论**：如果你的目标用户主要在中国大陆，**不建议直接使用 Vercel**。

---

## ✅ 国内访问友好的部署方案

### 方案 1：Cloudflare Pages（推荐 ⭐⭐⭐⭐⭐）

**优点**：
- ✅ **国内访问相对稳定**
- ✅ 免费 CDN 加速
- ✅ 支持 Next.js
- ✅ 自动 HTTPS
- ✅ 免费额度充足

**部署步骤**：
1. 访问 [dash.cloudflare.com](https://dash.cloudflare.com)
2. 登录后，点击 "Workers & Pages" → "Create application" → "Pages" → "Connect to Git"
3. 选择你的 GitHub 仓库
4. 构建设置：
   - **Framework preset**: Next.js
   - **Build command**: `pnpm run build`
   - **Build output directory**: `.next`
5. 点击 "Save and Deploy"

**访问地址**：`https://your-project.pages.dev`

---

### 方案 2：Netlify（部分可用 ⭐⭐⭐）

**优点**：
- ✅ 国内访问比 Vercel 稍好
- ✅ 免费额度充足
- ✅ 支持 Next.js

**缺点**：
- ⚠️ 偶尔访问不稳定
- ⚠️ 速度一般

**部署步骤**：
1. 访问 [netlify.com](https://netlify.com)
2. 使用 GitHub 登录
3. "Add new site" → "Import an existing project"
4. 选择 GitHub 仓库
5. 配置：
   - **Build command**: `pnpm run build`
   - **Publish directory**: `.next`
6. 点击 "Deploy site"

---

### 方案 3：国内云平台 - 阿里云/腾讯云（最稳定 ⭐⭐⭐⭐⭐）

#### 选项 A：阿里云云开发（推荐）

**优点**：
- ✅ 国内访问速度极快
- ✅ 稳定可靠
- ✅ 支持完整 Node.js 环境
- ✅ 免费额度：每月 100 万次调用

**部署步骤**：
1. 访问 [阿里云云开发](https://www.aliyun.com/product/cloudapp)
2. 创建应用
3. 选择 "Next.js" 模板
4. 导入代码或连接 Git
5. 配置环境变量
6. 部署

#### 选项 B：腾讯云 CloudBase

**优点**：
- ✅ 国内访问速度快
- ✅ 免费 CDN 加速
- ✅ 支持 Next.js

**部署步骤**：
1. 访问 [腾讯云 CloudBase](https://cloud.tencent.com/product/tcb)
2. 创建静态网站托管
3. 连接 Git 仓库
4. 配置构建命令
5. 部署

---

### 方案 4：Vercel + Cloudflare Workers（混合方案）

**原理**：使用 Cloudflare Workers 作为反向代理，加速国内访问

**优点**：
- ✅ 利用 Vercel 的开发体验
- ✅ 通过 Cloudflare CDN 加速
- ✅ 改善国内访问体验

**步骤**：
1. 先部署到 Vercel
2. 在 Cloudflare 创建 Workers
3. 配置反向代理规则

---

## 🎯 针对你的项目推荐

### 如果主要面向国内用户：

**首选方案**：Cloudflare Pages
- 简单易用
- 国内访问相对稳定
- 免费且功能完善

**备选方案**：阿里云云开发
- 国内访问速度最快
- 完整的服务支持

### 如果面向全球用户：

**方案**：Vercel + Cloudflare Pages 双部署
- 同时部署到两个平台
- 使用国内域名指向 Cloudflare Pages
- 使用国际域名指向 Vercel

---

## 📊 方案对比

| 平台 | 国内访问速度 | 稳定性 | 免费额度 | 部署难度 | 推荐指数 |
|------|-------------|--------|----------|---------|---------|
| Vercel | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ |
| Cloudflare Pages | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Netlify | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| 阿里云云开发 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 腾讯云 CloudBase | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 🚀 快速部署到 Cloudflare Pages

### 1. 准备工作

确保代码已推送到 GitHub：
```bash
cd /workspace/projects
git remote add origin https://github.com/你的用户名/ai-image-generator.git
git branch -M main
git push -u origin main
```

### 2. 部署到 Cloudflare Pages

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 登录（如果没有账号，先注册）
3. 点击 "Workers & Pages" → "Create application"
4. 选择 "Pages" → "Connect to Git"
5. 授权 Cloudflare 访问你的 GitHub
6. 选择 `ai-image-generator` 仓库
7. 配置构建设置：
   ```
   Framework preset: Next.js
   Build command: pnpm run build
   Build output directory: .next
   ```
8. 点击 "Save and Deploy"
9. 等待 2-3 分钟...

### 3. 访问你的网站

部署成功后，你会得到：
```
https://ai-image-generator.pages.dev
```

---

## 🔧 Cloudflare Pages 高级配置

### 环境变量

如果需要配置环境变量：

1. 在项目页面点击 "Settings" → "Functions" → "Environment variables"
2. 添加需要的环境变量

### 自定义域名

1. 点击 "Custom domains"
2. 添加你的域名
3. 按提示配置 DNS 记录

### 构建优化

在项目根目录创建 `wrangler.toml`：

```toml
compatibility_date = "2024-01-01"
compatibility_flags = ["nodejs_compat"]

[build]
command = "pnpm run build"
cwd = "."
watch_dirs = ["src"]
```

---

## ⚠️ 注意事项

### 图片加速问题

当前项目使用的图片存储（`*.tos.coze.site`）可能在国外，国内访问可能较慢。

**解决方案**：
1. 集成国内对象存储（如阿里云 OSS、腾讯云 COS）
2. 使用图片 CDN 加速
3. 考虑使用存储 Skill 将图片保存到国内存储

### API 调用速度

如果 API 服务器在国外，调用可能较慢。

**解决方案**：
1. 使用国内 API 服务
2. 配置 CDN 加速
3. 考虑使用边缘函数

---

## 💡 最终建议

### 对于你的 AI 图片生成工具：

**最佳方案**：Cloudflare Pages
- 免费且稳定
- 部署简单
- 国内访问体验较好
- 适合个人项目

**如果追求极致速度**：阿里云云开发
- 国内访问最快
- 完整的服务支持
- 适合有国内备案的项目

---

## 📚 相关文档

- [Cloudflare Pages 官方文档](https://developers.cloudflare.com/pages)
- [Next.js 部署到 Cloudflare](https://developers.cloudflare.com/pages/framework-guides/nextjs)
- [阿里云云开发文档](https://help.aliyun.com/product/cloudapp.html)
- [腾讯云 CloudBase 文档](https://cloud.tencent.com/document/product)

---

**总结**：如果主要面向国内用户，推荐使用 Cloudflare Pages 或阿里云云开发，避免使用 Vercel。
