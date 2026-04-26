# LaunchKit SaaS 模板说明（中文）

## 这是什么

这是一个可以直接作为 **“快速起 SaaS 网站”** 的模板项目。  
它的目标不是只给你一个 landing page，而是提前把下面这些共性能力搭好：

- 前端官网
- 用户注册 / 登录
- 受保护的 Dashboard
- 后端 API
- Stripe 订阅支付
- 前端与服务端埋点
- Vercel 直接部署结构
- 一个可替换的“核心功能模块”

你以后每做一个新产品，优先只替换核心功能，其他壳子尽量不动。

## 当前模板已经包含什么

### 平台内核

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- 明暗主题切换
- 官网 / Pricing / Contact / Privacy 页面
- 登录 / 注册页面
- 受保护的 `/dashboard`、`/billing`、`/settings`

### 认证

- `next-auth` v5
- 邮箱 + 密码登录
- 注册接口 `/api/auth/register`
- 受保护路由布局

### 数据层

- Drizzle ORM
- PostgreSQL schema
- 用户表
- 订阅表
- 使用事件表

### 支付

- Stripe Checkout
- Stripe Customer Portal
- Stripe Webhook 同步订阅状态
- 套餐配置集中管理

### 埋点与统计

- Vercel Analytics
- Vercel Speed Insights
- PostHog 客户端埋点入口
- 服务端事件入库
- `usage_events` 表用于内部统计

### 核心功能示例

当前默认核心功能是：

- `/text-generator`

它只是示例模块。你后续最常替换的就是这部分。

## 目录结构

```text
src/
  app/
    (site)/                    官网与公开页面
    (generator)/               登录后工作台
      dashboard/
      billing/
      settings/
      text-generator/          当前默认核心功能
    api/
      auth/
      analytics/
      stripe/
      chat/
  components/
    auth/                      认证相关组件
    billing/                   Stripe 按钮与交互
    generator/                 工作台壳子
    layout/                    头部、底部、导航
    sections/                  官网模块
  config/
    product.ts                 产品名、文案、CTA
    plans.ts                   套餐与价格配置
  lib/
    auth/                      密码与用户辅助
    analytics/                 埋点逻辑
    db/                        Drizzle schema 与查询
    stripe/                    Stripe 客户与订阅同步
  modules/
    core-feature/              可替换核心功能模块
  auth.ts                      NextAuth 配置
```

## 你以后主要改哪里

### 1. 改产品品牌和文案

- `src/config/product.ts`

这里控制：

- 产品名
- 描述
- 首页 headline
- CTA 文案
- 公司名 / 支持邮箱

### 2. 改套餐和价格

- `src/config/plans.ts`

这里控制：

- Free / Starter / Pro / Enterprise
- 月付 / 年付价格
- Stripe Price ID
- 功能说明

### 3. 改核心功能

- `src/modules/core-feature/config.ts`
- `src/app/(generator)/text-generator`
- `src/app/api/chat/route.ts`

如果你下一次做的不是 AI 文本工具，而是：

- SEO 内容生成
- 简历优化
- 自动化表单
- 工作流工具
- 运营后台
- 数据分析工具

你通常就是替换这里。

### 4. 改数据库

- `src/lib/db/schema.ts`
- `src/lib/db/queries.ts`

如果新产品需要自己的业务表，就在这里继续加。

## 环境变量

参考根目录：

- `.env.example`

最少建议配置这些：

```env
DATABASE_URL=
AUTH_SECRET=
NEXT_PUBLIC_APP_URL=http://localhost:3000

OPENAI_API_KEY=

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_STARTER_MONTHLY_PRICE_ID=
NEXT_PUBLIC_STRIPE_STARTER_YEARLY_PRICE_ID=
NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID=
NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID=

NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

## 本地启动

### 1. 安装依赖

```bash
npm install
```

### 2. 复制环境变量

```bash
cp .env.example .env
```

### 3. 准备数据库

你需要一条 Postgres 连接串，例如：

- Neon
- Vercel Postgres
- Supabase Postgres

然后生成 / 推送 schema：

```bash
npm run db:push
```

### 4. 启动开发环境

```bash
npm run dev
```

### 5. 访问页面

- `http://localhost:3000/` 官网
- `http://localhost:3000/signup` 注册
- `http://localhost:3000/signin` 登录
- `http://localhost:3000/dashboard` 工作台
- `http://localhost:3000/text-generator` 示例核心功能

## Stripe 如何接

### 1. 在 Stripe 创建价格

至少创建：

- Starter Monthly
- Starter Yearly
- Pro Monthly
- Pro Yearly

把对应 Price ID 填到：

- `NEXT_PUBLIC_STRIPE_STARTER_MONTHLY_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_STARTER_YEARLY_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID`

### 2. 配置 Secret

- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`

### 3. 本地监听 webhook

```bash
npm run stripe:listen
```

它会转发到：

- `/api/stripe/webhooks`

### 4. 模板里已经接好的接口

- `POST /api/stripe/checkout`
- `POST /api/stripe/portal`
- `POST /api/stripe/webhooks`

## 埋点说明

模板里目前有三层埋点：

### 1. Vercel

- 页面流量
- Web 性能

### 2. PostHog

- 前端事件捕获
- 页面浏览
- 产品行为分析

### 3. 自己数据库

- `usage_events`

这样即使你以后不依赖第三方 BI，也能先在自己数据库里看到关键事件。

## 当前默认事件

模板已经内置这些示例事件：

- `auth_signup_completed`
- `auth_login_completed`
- `billing_checkout_started`
- `billing_portal_opened`
- `billing_subscription_synced`
- `core_feature_generation_started`
- `core_feature_generation_completed`

## 部署到 Vercel

推荐流程：

1. 把仓库推到 GitHub
2. 在 Vercel 导入项目
3. 连接 Postgres
4. 填写环境变量
5. 配置 Stripe webhook
6. 部署

部署后用户就能直接访问：

- 官网
- 注册登录
- Dashboard
- 订阅支付
- 你的核心功能页

## 你以后起新产品的推荐流程

建议每次都按这个顺序：

1. 复制这个模板仓库
2. 修改 `src/config/product.ts`
3. 修改 `src/config/plans.ts`
4. 替换 `src/modules/core-feature` 和对应页面/API
5. 增加你的业务表
6. 保留 auth / billing / analytics / dashboard 不动
7. 部署到 Vercel

## 当前已知边界

为了让模板保持轻量和可复用，下面这些点目前还是“扩展位”：

- 邮件找回密码还没有接真实邮件提供商
- 社交登录没有默认启用
- 管理后台没有做完整权限分级 UI
- 示例核心功能仍然是文本生成器，不代表你必须做 AI 产品

## 一句话总结

这个项目现在已经从“AI demo 页面”升级成了一个真正可复用的 **SaaS 模板底座**：  
你可以直接拿它做前端官网、注册登录、后端 API、Stripe 支付、埋点统计和 Vercel 部署，然后只替换核心功能来快速上线新网站。
