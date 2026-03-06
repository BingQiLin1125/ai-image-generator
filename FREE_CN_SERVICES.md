# 国内免费部署平台详解 - AI 图片生成工具站

## 🎯 适合的国内免费服务

### 📊 快速对比表

| 平台 | 免费额度 | 国内访问 | 部署难度 | Next.js 支持 | 推荐指数 |
|------|---------|---------|---------|-------------|---------|
| **Cloudflare Pages** | 无限带宽 | ⭐⭐⭐⭐ | 简单 | ✅ 完整支持 | ⭐⭐⭐⭐⭐ |
| **Vercel** | 100GB/月 | ⭐⭐ | 简单 | ✅ 完整支持 | ⭐⭐ (不推荐) |
| **Railway** | $5/月 | ⭐⭐⭐⭐ | 简单 | ✅ 完整支持 | ⭐⭐⭐⭐ |
| **阿里云云开发** | 100万次/月 | ⭐⭐⭐⭐⭐ | 中等 | ✅ 完整支持 | ⭐⭐⭐⭐⭐ |
| **腾讯云 CloudBase** | 2GB存储 | ⭐⭐⭐⭐⭐ | 中等 | ✅ 完整支持 | ⭐⭐⭐⭐⭐ |
| **腾讯云轻量应用服务器** | 3个月免费 | ⭐⭐⭐⭐⭐ | 中等 | ✅ 完整支持 | ⭐⭐⭐⭐ |
| **华为云云应用** | 100万次/月 | ⭐⭐⭐⭐⭐ | 中等 | ✅ 完整支持 | ⭐⭐⭐⭐ |

---

## 🥇 方案 1：Cloudflare Pages（强烈推荐）

### 为什么推荐？

- ✅ **完全免费**：无限制带宽、无限项目、无限构建
- ✅ **国内访问相对稳定**：比 Vercel 好很多
- ✅ **全球 CDN**：自动加速
- ✅ **支持 Next.js 全功能**：SSR、API Routes、ISR
- ✅ **自动 HTTPS**：无需配置
- ✅ **部署简单**：连接 GitHub，自动部署
- ✅ **实时日志**：方便调试

### 免费额度详情

| 资源 | 免费额度 | 说明 |
|------|---------|------|
| 带宽 | 无限制 | 真正的无限 |
| 项目数 | 无限制 | 想建多少建多少 |
| 构建次数 | 500次/月 | 个人项目足够 |
| 构建时间 | 无限制 | 无限制 |
| 存储空间 | 无限制 | 无限制 |
| 自定义域名 | 无限制 | 免费配置 |
| SSL 证书 | 免费 | 自动续期 |

### 部署步骤（5 分钟）

#### 第 1 步：注册账号

1. 访问 [Cloudflare 注册页面](https://dash.cloudflare.com/sign-up)
2. 使用邮箱注册（推荐使用 Gmail 或国内邮箱）
3. 验证邮箱

#### 第 2 步：推送代码到 GitHub

```bash
cd /workspace/projects

# 初始化 Git（如果还没有）
git init
git add .
git commit -m "feat: AI 图片生成工具站"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/ai-image-generator.git
git branch -M main
git push -u origin main
```

#### 第 3 步：在 Cloudflare Pages 部署

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 点击左侧菜单 **"Workers & Pages"**
3. 点击 **"Create application"**
4. 选择 **"Pages"** 标签
5. 点击 **"Connect to Git"**
6. 授权 Cloudflare 访问你的 GitHub 账号
7. 选择 `ai-image-generator` 仓库
8. 配置构建选项：

```
项目名称：ai-image-generator
Framework preset: Next.js
Build command: pnpm run build
Build output directory: .next
Node.js version: 18 或更高（自动检测）
```

9. 点击 **"Save and Deploy"**
10. 等待 2-3 分钟...

#### 第 4 步：访问你的网站

部署成功后，你会得到：
```
https://ai-image-generator.pages.dev
```

**完成！** 🎉

### 高级配置

#### 环境变量

如果需要配置环境变量：

1. 在项目页面点击 **"Settings"**
2. 点击 **"Functions"** → **"Environment variables"**
3. 点击 **"Add variable"**
4. 添加变量名和值
5. 选择环境：Production / Preview / Development

#### 自定义域名

1. 在项目页面点击 **"Custom domains"**
2. 点击 **"Set up a custom domain"**
3. 输入你的域名（如 `your-domain.com`）
4. 按提示配置 DNS 记录

#### 构建优化

在项目根目录创建 `wrangler.toml`：

```toml
compatibility_date = "2024-01-01"
compatibility_flags = ["nodejs_compat"]

[build]
command = "pnpm run build"
cwd = "."
```

### 优缺点

**优点**：
- 完全免费，无隐形费用
- 部署简单，3 步完成
- 国内访问相对稳定
- 全球 CDN 加速
- 支持完整 Next.js 功能

**缺点**：
- 构建次数有限制（500次/月）
- 某些复杂功能可能受限

---

## 🥈 方案 2：阿里云云开发

### 为什么推荐？

- ✅ **国内访问速度最快**
- ✅ **免费额度充足**：100万次调用/月
- ✅ **企业级稳定性**
- ✅ **支持完整 Node.js 环境**
- ✅ **自带 CDN**
- ✅ **监控和日志完善**

### 免费额度详情

| 资源 | 免费额度 | 说明 |
|------|---------|------|
| 函数调用 | 100万次/月 | 个人项目绰绰有余 |
| CU（计算单元） | 100万 CU/月 | 相当于约400万次调用 |
| 存储空间 | 5GB | 用于存储代码和资源 |
| 流量 | 5GB/月 | 入站出站流量 |
| 请求执行时间 | 60秒 | 足够图片生成使用 |

### 部署步骤

#### 第 1 步：注册阿里云账号

1. 访问 [阿里云云开发](https://www.aliyun.com/product/cloudapp)
2. 点击 "立即使用"
3. 注册账号（需要手机号和实名认证）

#### 第 2 步：创建应用

1. 登录后，进入云开发控制台
2. 点击 "新建应用"
3. 选择应用类型：
   - 应用名称：`ai-image-generator`
   - 运行环境：Node.js 18+
   - 模板：空白模板或 Next.js 模板
4. 点击 "创建"

#### 第 3 步：部署代码

**方式 A：通过 Git 部署（推荐）**

1. 在应用页面点击 "代码管理"
2. 点击 "导入代码"
3. 选择 "GitHub" 或 "GitLab"
4. 授权阿里云访问你的仓库
5. 选择分支（main）
6. 点击 "部署"

**方式 B：通过 Web IDE 部署**

1. 点击 "Web IDE"
2. 删除默认代码
3. 复制你的代码（`src/`, `package.json`, `next.config.ts` 等）
4. 粘贴到 Web IDE
5. 在终端执行：
   ```bash
   pnpm install
   pnpm run build
   ```
6. 点击 "部署"

#### 第 4 步：配置环境变量

如果需要配置环境变量：

1. 在应用设置中找到 "环境变量"
2. 添加需要的变量
3. 点击 "保存"

#### 第 5 步：访问

阿里云会提供一个域名：
```
https://ai-image-generator.aliyunapp.com
```

### 优缺点

**优点**：
- 国内访问速度最快
- 企业级稳定性和安全性
- 免费额度充足
- 完整的监控和日志

**缺点**：
- 需要实名认证
- 部署相对复杂
- 需要绑定支付宝或信用卡

---

## 🥉 方案 3：腾讯云 CloudBase

### 为什么推荐？

- ✅ **国内访问速度快**
- ✅ **免费 CDN**
- ✅ **支持 Next.js**
- ✅ **开发工具友好**

### 免费额度详情

| 资源 | 免费额度 | 说明 |
|------|---------|------|
| 存储空间 | 2GB | 免费存储 |
| CDN 流量 | 5GB/月 | CDN 加速 |
| 数据库 | 2GB | 免费数据库 |
| 函数调用 | 按量计费 | 有免费额度 |
| 日志保留 | 7天 | 免费日志 |

### 部署步骤

#### 第 1 步：注册腾讯云账号

1. 访问 [腾讯云 CloudBase](https://cloud.tencent.com/product/tcb)
2. 注册账号（需要手机号和实名认证）

#### 第 2 步：创建环境

1. 登录后，进入 CloudBase 控制台
2. 点击 "新建环境"
3. 配置：
   - 环境名称：`ai-image-generator`
   - 套餐：免费套餐（基础版）
   - 地域：选择就近地域
4. 点击 "创建"

#### 第 3 步：部署静态网站

1. 在环境详情中，点击 "静态网站托管"
2. 点击 "上传文件" 或 "Git 部署"
3. 如果选择 Git：
   - 连接 GitHub 仓库
   - 配置构建命令：`pnpm run build`
   - 设置输出目录：`.next`
4. 点击 "部署"

#### 第 4 步：访问

腾讯云会提供一个域名：
```
https://your-env-id.service.tcloudbase.com
```

### 优缺点

**优点**：
- 国内访问速度快
- 免费额度相对充足
- 与微信生态集成好

**缺点**：
- 需要实名认证
- 免费额度相对较少
- 文档相对复杂

---

## 🏆 方案 4：腾讯云轻量应用服务器（3个月免费）

### 为什么推荐？

- ✅ **真正的服务器**：完整 Linux 环境
- ✅ **3个月免费**：新用户福利
- ✅ **国内访问速度最快**
- ✅ **完全控制权**
- ✅ **适合学习 Linux**

### 免费额度详情

| 资源 | 免费额度 | 说明 |
|------|---------|------|
| 免费时长 | 3个月 | 新用户专享 |
| 配置 | 2核2G | 个人项目足够 |
| 流量 | 4GB/月 | 流量包 |
| 带宽 | 30Mbps | 高速带宽 |

### 部署步骤

#### 第 1 步：申请免费服务器

1. 访问 [腾讯云轻量应用服务器](https://cloud.tencent.com/product/lighthouse)
2. 新用户点击 "立即试用"
3. 选择配置：
   - 镜像：Node.js 18
   - 地域：选择就近地域
   - 套餐：免费套餐
4. 点击 "立即购买"（实际免费）

#### 第 2 步：连接服务器

```bash
# 使用 SSH 连接（Windows 使用 PuTTY）
ssh root@你的服务器IP

# 输入密码（腾讯云控制台查看）
```

#### 第 3 步：安装 Node.js 和 pnpm

```bash
# 更新系统
apt update

# 安装 Node.js（如果未预装）
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# 安装 pnpm
npm install -g pnpm
```

#### 第 4 步：部署代码

```bash
# 克隆代码
git clone https://github.com/你的用户名/ai-image-generator.git
cd ai-image-generator

# 安装依赖
pnpm install

# 构建
pnpm run build

# 安装 PM2（进程管理器）
npm install -g pm2

# 启动应用
pm2 start pnpm --name "ai-image-generator" -- start

# 设置开机自启
pm2 startup
pm2 save
```

#### 第 5 步：配置 Nginx（可选）

```bash
# 安装 Nginx
apt install -y nginx

# 配置 Nginx
nano /etc/nginx/sites-available/ai-image-generator

# 添加以下配置
server {
    listen 80;
    server_name 你的域名或IP;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# 启用配置
ln -s /etc/nginx/sites-available/ai-image-generator /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

#### 第 6 步：配置防火墙

```bash
# 允许 HTTP 和 HTTPS
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 22/tcp
ufw enable
```

### 优缺点

**优点**：
- 完整的服务器控制权
- 3个月完全免费
- 国内访问速度最快
- 学习 Linux 的好机会

**缺点**：
- 需要一定的 Linux 知识
- 3个月后需要付费（约 50元/月）
- 需要手动维护

---

## 📊 综合对比和推荐

### 按需求推荐

#### 1. 如果想要最快、最简单的部署

**👉 Cloudflare Pages**

- 部署时间：5 分钟
- 技术要求：低
- 适合人群：所有开发者

#### 2. 如果追求极致性能

**👉 阿里云云开发**

- 访问速度：最快
- 技术要求：中等
- 适合人群：需要高性能、正式项目

#### 3. 如果想学习 Linux 和服务器运维

**👉 腾讯云轻量应用服务器**

- 学习价值：高
- 免费时长：3个月
- 适合人群：学习 Linux 的开发者

#### 4. 如果需要与微信生态集成

**👉 腾讯云 CloudBase**

- 微信集成：好
- 技术要求：中等
- 适合人群：微信小程序开发者

---

## 💰 成本分析（免费额度用完后）

| 平台 | 付费方案 | 月成本 | 适合场景 |
|------|---------|--------|---------|
| Cloudflare Pages | 始终免费 | $0 | 个人项目 |
| Vercel | Pro | $20 | 专业项目 |
| 阿里云云开发 | 基础版 | ¥10-50/月 | 小型项目 |
| 腾讯云 CloudBase | 基础版 | ¥10-30/月 | 小型项目 |
| 腾讯云轻量服务器 | 基础版 | ¥50/月 | 中型项目 |

---

## 🎯 最终推荐方案

### 对于你的 AI 图片生成工具站：

**🏆 首选：Cloudflare Pages**

**理由**：
1. **完全免费**：永远免费，不用担心费用
2. **部署简单**：3 步完成，无需配置服务器
3. **国内访问相对稳定**：比 Vercel 好很多
4. **支持完整 Next.js**：SSR、API Routes 都支持
5. **全球 CDN**：自动加速
6. **自动 HTTPS**：无需配置
7. **实时日志**：方便调试

**唯一需要注意**：
- 图片服务器（`*.tos.coze.site`）可能在国外，图片加载可能稍慢

### 备选方案：阿里云云开发

如果你发现 Cloudflare Pages 的访问速度不够快，可以切换到阿里云云开发。

---

## 🚀 立即开始部署

### Cloudflare Pages 部署（推荐）

```bash
# 1. 推送代码到 GitHub
cd /workspace/projects
git init
git add .
git commit -m "feat: AI 图片生成工具站"
git remote add origin https://github.com/你的用户名/ai-image-generator.git
git push -u origin main

# 2. 访问 Cloudflare Pages 部署
# https://dash.cloudflare.com → Workers & Pages → Create application → Pages → Connect to Git

# 3. 等待 2-3 分钟，完成！
```

### 阿里云云开发部署

```bash
# 1. 访问阿里云云开发
# https://www.aliyun.com/product/cloudapp

# 2. 创建应用，导入 GitHub 仓库

# 3. 部署，完成！
```

---

## 📝 部署检查清单

### 部署前检查
- [ ] 代码已推送到 GitHub
- [ ] package.json 配置正确
- [ ] next.config.ts 已配置图片域名
- [ ] 本地测试通过

### 部署后验证
- [ ] 网站可以正常访问
- [ ] API 接口正常工作
- [ ] 图片生成功能正常
- [ ] 下载功能正常
- [ ] 历史记录功能正常

---

## 🎉 总结

**免费国内服务排名**：

1. **Cloudflare Pages** ⭐⭐⭐⭐⭐ - 首选，完全免费且稳定
2. **阿里云云开发** ⭐⭐⭐⭐⭐ - 速度最快，适合正式项目
3. **腾讯云轻量服务器** ⭐⭐⭐⭐ - 3个月免费，适合学习
4. **腾讯云 CloudBase** ⭐⭐⭐⭐ - 适合微信生态

**现在就开始部署吧！** 🚀
