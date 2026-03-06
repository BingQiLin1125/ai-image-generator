# 国内部署完整指南 - AI 图片生成工具站

## 🚨 问题诊断

你遇到的错误：`/api/generate:1 Failed to load resource: the server responded with a status of 500 ()`

**根本原因**：
1. ✗ 国外部署环境（如 Vercel）无法稳定连接到 coze 图片生成服务
2. ✗ 网络超时或连接被阻断
3. ✗ API 调用超时（默认 30 秒可能不够）

**解决方案**：部署到国内平台或使用国内友好的服务

---

## ✅ 推荐的国内部署方案

### 方案 1：Cloudflare Pages（最简单，免费）⭐⭐⭐⭐⭐

#### 为什么推荐？
- ✅ 国内访问相对稳定（比 Vercel 好很多）
- ✅ 免费 CDN 全球加速
- ✅ 支持 Next.js 完整功能
- ✅ 自动 HTTPS
- ✅ 免费额度充足

#### 部署步骤（5 分钟搞定）

**第 1 步：推送代码到 GitHub**

```bash
cd /workspace/projects

# 如果还没有 Git 仓库
git init
git add .
git commit -m "feat: AI 图片生成工具站"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/ai-image-generator.git
git branch -M main
git push -u origin main
```

**第 2 步：部署到 Cloudflare Pages**

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 登录账号（没有的话先注册）
3. 点击左侧菜单 **"Workers & Pages"**
4. 点击 **"Create application"**
5. 选择 **"Pages"** 标签
6. 点击 **"Connect to Git"**
7. 授权 Cloudflare 访问你的 GitHub 账号
8. 选择 `ai-image-generator` 仓库
9. 配置构建选项：

```
Framework preset: Next.js
Build command: pnpm run build
Build output directory: .next
```

10. 点击 **"Save and Deploy"**
11. 等待 2-3 分钟...

**第 3 步：访问你的网站**

部署成功后，你会得到一个 URL：
```
https://ai-image-generator.pages.dev
```

---

### 方案 2：阿里云云开发（速度最快）⭐⭐⭐⭐⭐

#### 为什么推荐？
- ✅ 国内访问速度**最快**
- ✅ 完整的 Node.js 支持
- ✅ 稳定可靠
- ✅ 免费额度：每月 100 万次调用

#### 部署步骤

**第 1 步：注册阿里云账号**

访问 [阿里云云开发](https://www.aliyun.com/product/cloudapp)

**第 2 步：创建应用**

1. 登录后，点击 "立即使用"
2. 选择 "创建应用"
3. 选择 "Next.js" 模板
4. 配置应用信息：
   - 应用名称：`ai-image-generator`
   - 运行环境：Node.js 18+
5. 点击 "创建"

**第 3 步：部署代码**

**方式 A：导入 Git 仓库**
1. 在应用页面选择 "导入代码"
2. 连接你的 GitHub 仓库
3. 点击 "部署"

**方式 B：上传代码包**
```bash
# 在本地打包
cd /workspace/projects
pnpm run build

# 创建部署包
tar -czf deploy.tar.gz .next package.json pnpm-lock.yaml

# 上传到阿里云控制台
```

**第 4 步：配置环境变量**

如果需要配置环境变量，在应用设置中添加。

**第 5 步：访问**

阿里云会提供一个 `.aliyunapp.com` 域名或自定义域名。

---

### 方案 3：腾讯云 CloudBase（腾讯云用户推荐）⭐⭐⭐⭐

#### 部署步骤

1. 访问 [腾讯云 CloudBase](https://cloud.tencent.com/product/tcb)
2. 创建静态网站托管
3. 连接 GitHub 仓库
4. 配置构建命令：`pnpm run build`
5. 部署

---

### 方案 4：Railway（国内可用）⭐⭐⭐⭐

#### 部署步骤

1. 访问 [railway.app](https://railway.app)
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择你的仓库
4. Railway 会自动检测 Next.js
5. 点击 "Deploy"

---

## 🔧 方案对比

| 平台 | 国内访问速度 | 稳定性 | 部署难度 | 免费额度 | 推荐指数 |
|------|------------|--------|---------|---------|---------|
| **Vercel** | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ (不推荐) |
| **Cloudflare Pages** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ (首选) |
| **阿里云云开发** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **腾讯云 CloudBase** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Railway** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 🛠️ 代码优化（已应用）

我已经优化了代码以提升稳定性：

### 1. 增强的错误处理
- ✅ 详细的日志记录
- ✅ 超时配置（60 秒）
- ✅ 网络错误识别
- ✅ 友好的错误提示

### 2. API 优化
```typescript
// 新增超时配置
const config = new Config({
  timeout: 60000, // 60秒超时
});
```

### 3. 图片域名配置
```typescript
// next.config.ts 已配置
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**.tos.coze.site',
      pathname: '/**',
    },
  ],
}
```

---

## 🚀 快速开始部署

### 推荐流程（Cloudflare Pages）

```bash
# 1. 初始化 Git 仓库
cd /workspace/projects
git init
git add .
git commit -m "feat: AI 图片生成工具站"

# 2. 推送到 GitHub
git remote add origin https://github.com/你的用户名/ai-image-generator.git
git branch -M main
git push -u origin main

# 3. 在 Cloudflare Pages 部署（浏览器操作）
# 访问 https://dash.cloudflare.com
# Workers & Pages → Create application → Pages → Connect to Git
```

### 验证部署

部署成功后测试：
```bash
# 测试 API
curl -X POST https://your-site.pages.dev/api/generate \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"A cat","size":"2K"}'
```

---

## 🐛 故障排查

### 问题 1：部署后 API 返回 500

**可能原因**：
- 环境变量未配置
- 网络连接问题
- API Key 无效

**解决方案**：
1. 查看 Cloudflare Functions 日志
2. 检查环境变量配置
3. 测试网络连接

### 问题 2：图片加载失败

**可能原因**：
- 图片服务器在国外
- CDN 配置问题

**解决方案**：
```typescript
// 已在 next.config.ts 中配置
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**.tos.coze.site',
    },
  ],
}
```

### 问题 3：构建失败

**可能原因**：
- Node.js 版本不匹配
- 依赖安装失败

**解决方案**：
1. 确认 Node.js 版本 >= 18
2. 检查 package.json 中的 engines 字段：
```json
{
  "engines": {
    "node": ">=18.0.0",
    "pnpm": ">=9.0.0"
  }
}
```

### 问题 4：部署成功但无法访问

**可能原因**：
- 域名配置问题
- DNS 解析延迟

**解决方案**：
1. 等待 5-10 分钟让 DNS 生效
2. 检查域名配置
3. 使用 Cloudflare 提供的默认域名

---

## 📊 性能优化建议

### 1. 图片优化

当前项目使用的是临时签名 URL，如需长期存储：

```typescript
// 集成对象存储
import { Storage } from '@/lib/storage';

const saveImage = async (imageUrl: string) => {
  const storage = new Storage();
  return await storage.upload(imageUrl);
};
```

### 2. CDN 加速

- Cloudflare 自动提供 CDN
- 国内平台自带 CDN
- 无需额外配置

### 3. 缓存策略

```typescript
// API 响应缓存
export async function GET(request: NextRequest) {
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600',
    },
  });
}
```

---

## 🎯 最终推荐

### 如果你是个人用户，想要快速部署：

**👉 选择 Cloudflare Pages**
- 简单快速
- 免费稳定
- 5 分钟搞定

### 如果你追求极致性能：

**👉 选择阿里云云开发**
- 国内速度最快
- 企业级服务
- 适合正式产品

### 如果面向全球用户：

**👉 多平台部署**
- Cloudflare Pages（国内访问）
- Vercel（国际访问）
- 使用 DNS 智能分流

---

## ✅ 部署检查清单

部署前检查：
- [ ] 代码已推送到 GitHub
- [ ] package.json 配置正确
- [ ] next.config.ts 已配置图片域名
- [ ] 本地测试通过

部署后验证：
- [ ] 网站可以正常访问
- [ ] API 接口正常工作
- [ ] 图片生成功能正常
- [ ] 下载功能正常
- [ ] 历史记录功能正常

---

## 📞 获取帮助

如果遇到问题：

1. **查看日志**：Cloudflare Dashboard → Functions → Logs
2. **查看文档**：
   - [Cloudflare Pages 文档](https://developers.cloudflare.com/pages)
   - [Next.js 部署指南](https://nextjs.org/docs/deployment)
3. **检查网络**：确认部署环境可以访问 coze 服务

---

## 🎉 开始部署吧！

**现在就开始，5 分钟内完成部署！**

1. 推送代码到 GitHub
2. 在 Cloudflare Pages 部署
3. 享受稳定的国内访问体验

有任何问题随时问我！🚀
