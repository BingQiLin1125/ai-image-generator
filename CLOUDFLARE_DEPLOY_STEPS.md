# Cloudflare Pages 部署指南 - 一步步操作

## 📋 准备工作检查

✅ 代码已提交到 Git  
✅ 项目配置完整  
✅ TypeScript 编译通过  
✅ API 接口测试通过  

---

## 🚀 部署步骤（请按顺序执行）

### 第 1 步：在 GitHub 创建仓库

1. 访问 [GitHub 新仓库页面](https://github.com/new)
2. 填写仓库信息：

   - **Repository name**: `ai-image-generator`（或你喜欢的名字）
   - **Description**: AI 图片生成工具站
   - **Public/Private**: 选择 **Public**（推荐，Cloudflare 免费版支持）
   - **Initialize this repository**: ❌ 不要勾选（不要创建 README、.gitignore 等）

3. 点击 **"Create repository"** 按钮
4. 复制仓库 URL（选择 HTTPS 或 SSH）

   **HTTPS 格式**：`https://github.com/你的用户名/ai-image-generator.git`
   **SSH 格式**：`git@github.com:你的用户名/ai-image-generator.git`

**⚠️ 重要**：记下你的仓库地址，下一步要用！

---

### 第 2 步：推送代码到 GitHub

在项目目录执行以下命令：

```bash
# 确保在项目目录
cd /workspace/projects

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/ai-image-generator.git

# 推送代码到 GitHub
git branch -M main
git push -u origin main
```

**如果遇到认证问题**：

**方案 A：使用 GitHub Personal Access Token（推荐）**

1. 访问 [GitHub Token 设置](https://github.com/settings/tokens)
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 设置：
   - Note: `Cloudflare Deployment`
   - Expiration: `No expiration`（或 90 天）
   - 勾选 `repo` 权限
4. 点击 "Generate token"
5. **复制 token**（只显示一次，请妥善保存）
6. 推送时使用 token：

```bash
git remote set-url origin https://你的token@github.com/你的用户名/ai-image-generator.git
git push -u origin main
```

**方案 B：使用 SSH（推荐长期使用）**

```bash
# 生成 SSH 密钥（如果还没有）
ssh-keygen -t ed25519 -C "your_email@example.com"

# 启动 SSH 代理
eval "$(ssh-agent -s)"

# 添加密钥
ssh-add ~/.ssh/id_ed25519

# 复制公钥
cat ~/.ssh/id_ed25519.pub
```

1. 复制输出的公钥
2. 访问 [GitHub SSH Keys](https://github.com/settings/keys)
3. 点击 "New SSH key"
4. 粘贴公钥
5. 保存
6. 使用 SSH 推送：

```bash
git remote set-url origin git@github.com:你的用户名/ai-image-generator.git
git push -u origin main
```

**✅ 成功标志**：
看到类似这样的输出：
```
Enumerating objects: XX, done.
Counting objects: 100% (XX/XX), done.
Writing objects: 100% (XX/XX), done.
To https://github.com/你的用户名/ai-image-generator.git
 * [new branch]      main -> main
```

---

### 第 3 步：在 Cloudflare Pages 部署

#### 3.1 注册/登录 Cloudflare

1. 访问 [Cloudflare 注册页面](https://dash.cloudflare.com/sign-up)
2. 填写邮箱和密码
3. 点击 "Create Account"
4. 验证邮箱（会收到验证邮件）
5. 登录后跳转到 Dashboard

#### 3.2 连接 GitHub 账号

1. 点击左侧菜单 **"Workers & Pages"**
2. 点击 **"Create application"**
3. 选择 **"Pages"** 标签
4. 点击 **"Connect to Git"**
5. 选择 **"GitHub"**
6. 点击 **"Connect to GitHub"**
7. 授权 Cloudflare 访问你的 GitHub：
   - 选择 "All repositories" 或 "Only select repositories"
   - 建议选择 "Only select repositories"，然后选择你的 `ai-image-generator` 仓库
   - 点击 "Install & Authorize"

#### 3.3 导入仓库

1. 在 "Connect to Git" 页面，选择 `ai-image-generator` 仓库
2. 点击 **"Begin setup"**

#### 3.4 配构建设置

填写以下信息：

**Project settings**：
- **Project name**: `ai-image-generator`（自动填写，可修改）
- **Production branch**: `main`（默认，不要改）

**Build settings**：
- **Framework preset**: 选择 **"Next.js"**
- **Build command**: 自动填写为 `npm run build`
  - **⚠️ 修改为**: `pnpm run build`
- **Build output directory**: 自动填写为 `.next`（不要改）

**或者使用高级配置**：

点击 "Add more framework and environment variables" 展开更多选项：

```
Framework preset: Next.js
Build command: pnpm run build
Build output directory: .next

Environment variables (optional):
- NODE_VERSION: 18
```

#### 3.5 部署

1. 确认配置无误
2. 点击 **"Save and Deploy"**
3. 等待构建和部署（2-3 分钟）

**构建过程**：
- Cloudflare 会克隆你的仓库
- 安装依赖（`pnpm install`）
- 构建项目（`pnpm run build`）
- 部署到全球 CDN

**✅ 成功标志**：
看到 "Deployment successful!" 和访问链接：
```
https://ai-image-generator.pages.dev
```

---

### 第 4 步：验证部署

1. 点击 Cloudflare 提供的 URL（如 `https://ai-image-generator.pages.dev`）
2. 测试功能：
   - ✅ 页面正常加载
   - ✅ 输入描述文字
   - ✅ 选择图片尺寸
   - ✅ 点击"开始生成"
   - ✅ 检查是否成功生成图片
   - ✅ 测试下载功能
   - ✅ 测试历史记录功能

**如果遇到问题**，查看下一节的故障排查。

---

## 🐛 故障排查

### 问题 1：构建失败 - "Module not found"

**错误信息**：
```
Error: Module not found: Can't resolve 'xxx'
```

**解决方案**：
1. 检查 `package.json` 中的依赖是否正确
2. 确保 `pnpm-lock.yaml` 已提交到 Git
3. 查看 Cloudflare 构建日志

### 问题 2：构建失败 - "pnpm not found"

**错误信息**：
```
Error: pnpm: command not found
```

**解决方案**：
在 Cloudflare Pages 设置中添加环境变量：
```
NPM_FLAGS: --use-pnpm
```

或者修改构建命令：
```
Build command: npm install -g pnpm && pnpm run build
```

### 问题 3：构建超时

**错误信息**：
```
Error: Build timed out
```

**解决方案**：
1. 确保网络连接稳定
2. 检查是否有大型依赖包
3. 考虑优化构建过程

### 问题 4：部署成功但 API 返回 500

**错误信息**：
```
/api/generate: 500 Internal Server Error
```

**解决方案**：
1. 查看 Cloudflare Functions 日志
2. 检查环境变量配置
3. 查看 API 代码中的错误处理
4. 测试网络连接

**查看日志**：
1. 进入 Cloudflare Dashboard
2. 点击你的项目
3. 点击 "Functions" → "Real-time logs"

### 问题 5：图片无法显示

**错误信息**：
图片显示为空白或加载失败

**解决方案**：
1. 检查 `next.config.ts` 中的图片域名配置
2. 确保 `*.tos.coze.site` 已添加到 `remotePatterns`
3. 查看浏览器控制台错误

### 问题 6：自定义域名无法访问

**错误信息**：
```
ERR_NAME_NOT_RESOLVED
```

**解决方案**：
1. 等待 5-10 分钟让 DNS 生效
2. 检查域名 DNS 配置
3. 确认 Cloudflare 已正确配置 DNS

---

## 🔧 高级配置

### 1. 自定义域名

1. 在项目页面点击 **"Custom domains"**
2. 点击 **"Set up a custom domain"**
3. 输入你的域名（如 `your-domain.com`）
4. 选择是否使用 Cloudflare DNS
5. 按提示配置 DNS 记录

### 2. 环境变量

如果需要配置环境变量：

1. 在项目页面点击 **"Settings"**
2. 点击 **"Functions"** → **"Environment variables"**
3. 点击 **"Add variable"**
4. 添加变量：
   ```
   Variable name: NODE_VERSION
   Value: 18
   Environment: Production, Preview, Development
   ```
5. 点击 "Save"

### 3. 预览部署

每次推送代码到非 main 分支会自动创建预览部署：

```bash
# 创建新分支
git checkout -b feature/new-ui

# 推送代码
git push origin feature/new-ui

# Cloudflare 会自动创建预览部署
# 访问 https://your-project.pages.dev 查看预览
```

### 4. 构建优化

创建 `.nvmrc` 文件指定 Node 版本：

```bash
echo "18" > .nvmrc
git add .nvmrc
git commit -m "chore: 指定 Node.js 18"
git push
```

---

## 📊 监控和分析

### 查看构建日志

1. 进入项目页面
2. 点击 "Deployments"
3. 选择具体的部署记录
4. 查看 "Build log"

### 查看实时日志

1. 点击 "Functions" → "Real-time logs"
2. 选择环境（Production / Preview）
3. 实时查看请求日志

### 查看分析数据

1. 点击 "Analytics"
2. 查看：
   - 访问量
   - 响应时间
   - 错误率
   - 地理分布

---

## ✅ 部署检查清单

部署前检查：
- [ ] 代码已推送到 GitHub
- [ ] package.json 配置正确
- [ ] next.config.ts 已配置图片域名
- [ ] 本地测试通过
- [ ] 构建命令正确（`pnpm run build`）

部署后验证：
- [ ] 网站可以正常访问
- [ ] 页面样式正确
- [ ] API 接口正常工作
- [ ] 图片生成功能正常
- [ ] 下载功能正常
- [ ] 历史记录功能正常
- [ ] 控制台无错误

---

## 🎉 完成！

恭喜！你的 AI 图片生成工具站已成功部署到 Cloudflare Pages！

**你的网站地址**：
```
https://ai-image-generator.pages.dev
```

**现在就可以访问了！** 🚀

---

## 📞 需要帮助？

如果遇到问题：

1. **查看文档**：[Cloudflare Pages 文档](https://developers.cloudflare.com/pages)
2. **查看日志**：Cloudflare Dashboard → Functions → Logs
3. **检查配置**：确认构建设置和环境变量
4. **查看浏览器控制台**：F12 查看前端错误

**祝你部署顺利！** 🎊
