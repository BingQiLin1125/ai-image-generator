# Vercel 部署指南

本指南将帮助你将 AI 图片生成工具站部署到 Vercel 免费服务器。

---

## 📋 部署前检查清单

- ✅ 项目已初始化 Git 仓库
- ✅ 代码已提交到本地仓库
- ✅ Next.js 项目配置正确
- ✅ TypeScript 编译通过
- ✅ API 接口测试通过

---

## 🚀 部署步骤

### 步骤 1: 创建 GitHub 仓库

1. 访问 [GitHub](https://github.com) 并登录你的账号
2. 点击右上角的 `+` 按钮，选择 `New repository`
3. 填写仓库信息：
   - **Repository name**: `ai-image-generator`（或其他你喜欢的名字）
   - **Description**: AI 图片生成工具站
   - **Public/Private**: 选择 Public（推荐）
4. 点击 `Create repository`

**复制仓库地址**，格式类似：`https://github.com/your-username/ai-image-generator.git`

---

### 步骤 2: 推送代码到 GitHub

在项目根目录执行以下命令：

```bash
# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/your-username/ai-image-generator.git

# 推送代码到 GitHub
git branch -M main
git push -u origin main
```

**如果遇到认证问题**，请使用：
```bash
# 如果使用个人访问令牌
git remote set-url origin https://your-token@github.com/your-username/ai-image-generator.git

# 或者使用 SSH（推荐）
git remote set-url origin git@github.com:your-username/ai-image-generator.git
```

---

### 步骤 3: 部署到 Vercel

#### 方法 A: 通过 Vercel 网站部署

1. 访问 [vercel.com](https://vercel.com)
2. 点击右上角的 `Login`，使用 **GitHub 账号登录**
3. 登录后，点击 `Add New` → `Project`
4. 在 "Import an Existing Project" 部分，找到你的 `ai-image-generator` 仓库
5. 点击 `Import`

#### 方法 B: 通过 Vercel CLI 部署（推荐）

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录 Vercel
vercel login

# 部署项目
cd /workspace/projects
vercel
```

按照提示操作即可。

---

### 步骤 4: 配置项目设置

Vercel 会自动检测 Next.js 项目，但你可能需要调整一些设置：

#### 4.1 构建配置

通常 Vercel 会自动配置，如需手动设置：

- **Framework Preset**: Next.js
- **Root Directory**: `./`（默认）
- **Build Command**: `pnpm run build`（自动检测）
- **Output Directory**: `.next`（自动检测）

#### 4.2 环境变量（如需要）

如果你的项目需要环境变量：

1. 在项目页面点击 `Settings` → `Environment Variables`
2. 点击 `Add New`
3. 添加需要的环境变量（例如 API Key）
4. 选择环境：`Production`, `Preview`, `Development`
5. 点击 `Save`

**注意**：当前项目集成的 `coze-coding-dev-sdk` 已经自动从环境变量加载配置，通常无需手动配置。

---

### 步骤 5: 开始部署

1. 确认配置无误后，点击 `Deploy` 按钮
2. 等待 2-3 分钟，Vercel 会自动构建和部署
3. 部署完成后，你会看到：
   - 🎉 部署成功的消息
   - 🌐 你的网站 URL（如：`https://ai-image-generator.vercel.app`）
   - 📋 构建日志（可查看详细信息）

---

### 步骤 6: 验证部署

1. 点击 Vercel 提供的 URL 访问你的网站
2. 测试图片生成功能：
   - 输入描述文字
   - 选择图片尺寸
   - 点击"开始生成"
   - 检查是否成功生成图片
3. 测试下载功能
4. 检查历史记录功能

---

## 🔧 高级配置（可选）

### 1. 自定义域名

1. 在项目页面点击 `Settings` → `Domains`
2. 输入你的域名（如 `your-domain.com`）
3. 按照提示配置 DNS 记录

### 2. 性能优化

在 `next.config.ts` 中添加：

```typescript
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.tos.coze.site',
      },
    ],
  },
};
```

### 3. 缓存配置

Vercel 默认提供智能缓存，无需额外配置。

---

## 🐛 常见问题排查

### 问题 1: 构建失败

**错误信息**: `Module not found`

**解决方案**:
```bash
# 检查 package.json
cat package.json

# 确保依赖已安装
pnpm install

# 本地测试构建
pnpm run build
```

### 问题 2: API 调用失败

**错误信息**: `500 Internal Server Error`

**可能原因**:
- 环境变量未配置
- API Key 无效
- SDK 配置问题

**解决方案**:
1. 检查 Vercel 函数日志
2. 确认环境变量已正确配置
3. 查看构建日志中的错误信息

### 问题 3: 图片无法显示

**错误信息**: `Failed to load image`

**解决方案**:
在 `next.config.ts` 中配置远程图片域名：

```typescript
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.tos.coze.site',
      },
    ],
  },
};
```

### 问题 4: pnpm 版本问题

**错误信息**: `pnpm version mismatch`

**解决方案**:
在项目根目录创建 `.npmrc` 文件：

```ini
enable-pre-post-scripts=true
```

或在 Vercel 设置中指定 Node.js 版本。

---

## 📊 监控和日志

### 查看实时日志

1. 在 Vercel 项目页面，点击 `Logs` 标签
2. 选择环境（Production / Preview）
3. 实时查看访问日志和错误日志

### 查看构建日志

1. 点击 `Deployments` 标签
2. 选择具体的部署记录
3. 查看 Build Log

### 性能分析

Vercel 提供：
- Real User Monitoring (RUM)
- Web Vitals
- Core Web Vitals

---

## 🔄 持续部署

配置完成后，每次你推送代码到 GitHub：

```bash
git add .
git commit -m "feat: 新功能"
git push
```

Vercel 会自动：
1. 检测到新代码
2. 触发自动构建
3. 部署到预览环境（生成一个预览 URL）
4. 合并到 main 分支后，自动部署到生产环境

---

## 📦 免费额度

Vercel 免费版提供：

| 资源 | 额度 |
|------|------|
| 带宽 | 100GB / 月 |
| 构建时间 | 6,000 分钟 / 月 |
| Serverless Function 执行时间 | 100 小时 / 月 |
| 项目数量 | 无限制 |
| 自定义域名 | 无限制 |

对于个人项目和中小型应用，免费版完全够用！

---

## ✅ 部署成功检查清单

- [ ] 代码已推送到 GitHub
- [ ] Vercel 成功导入项目
- [ ] 构建成功（无错误）
- [ ] 网站可访问
- [ ] API 接口正常工作
- [ ] 图片生成功能正常
- [ ] 下载功能正常
- [ ] 历史记录功能正常

---

## 🎉 完成！

恭喜！你的 AI 图片生成工具站已经成功部署到 Vercel！

**你的网站地址**：`https://your-project.vercel.app`

---

## 📞 获取帮助

如果遇到问题，可以：

1. 查看 [Vercel 官方文档](https://vercel.com/docs)
2. 查看 [Next.js 部署指南](https://nextjs.org/docs/deployment)
3. 在 Vercel Dashboard 查看详细的错误日志

---

**祝你部署顺利！** 🚀
