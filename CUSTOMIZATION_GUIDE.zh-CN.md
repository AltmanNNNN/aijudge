# 模板定制指南（中文）

## 这份文档解决什么问题

这份文档专门说明：

- 这个模板里最常需要修改的文件分别负责什么功能
- 什么时候应该修改它们
- 应该怎么改
- 改动之间的关系是什么

你以后每次基于这个模板做一个新站，通常不需要通读整个项目，优先看这份文档就够了。

---

## 一、最常修改的 8 个位置

下面这 8 个位置，是你后续做新站时最常改的。

| 文件 | 负责什么 | 什么时候改 |
| --- | --- | --- |
| `src/config/product.ts` | 产品品牌、文案、CTA、公司信息 | 每次新站都改 |
| `src/config/plans.ts` | 套餐、价格、Stripe Price ID、套餐功能点 | 做付费或改价格时改 |
| `src/modules/core-feature/config.ts` | 当前核心功能的名字、路由、埋点事件名 | 每次换核心功能时改 |
| `src/app/(generator)/text-generator/page.tsx` | 核心功能的前端页面和交互 | 改核心功能页面时改 |
| `src/app/api/chat/route.ts` | 核心功能的后端逻辑 | 改核心功能后端时改 |
| `src/lib/ai/model.ts` | 用哪个模型 | 换模型时改 |
| `src/lib/ai/prompts.ts` | AI 系统提示词 | 改输出风格和任务目标时改 |
| `.env.example` | 环境变量模板 | 增加新服务时改 |

如果你只是做一个“换品牌 + 换功能 + 换价格”的新站，基本只改这些地方。

---

## 二、每个位置负责什么，应该怎么改

## 1. `src/config/product.ts`

### 负责什么

这个文件是整个网站的“产品配置中心”，主要负责：

- 产品名
- 简称
- 网站描述
- 首页主标题
- 首页副标题
- 主按钮文案和跳转地址
- 次按钮文案和跳转地址
- 支持邮箱
- 公司名
- 页脚法律链接

### 什么时候改

只要是新产品，基本都要改这个文件。

### 怎么改

比如你要把当前模板改成一个“AI 简历优化工具”，可以改成：

```ts
export const productConfig = {
  name: 'ResumeBoost',
  shortName: 'ResumeBoost',
  description: 'An AI resume optimization tool for job seekers.',
  headline: 'Turn your resume into more interviews.',
  subheadline:
    'Upload your resume, improve your wording, and tailor it for every job description.',
  primaryCta: {
    label: 'Start Free',
    href: '/signup',
  },
  secondaryCta: {
    label: 'Try Demo',
    href: '/resume-tool',
  },
  supportEmail: 'support@resumeboost.ai',
  companyName: 'ResumeBoost Studio',
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;
```

### 修改影响范围

这个文件改完后，通常会影响：

- 首页文案
- `<title>` 和描述
- 顶部和页脚品牌文案
- CTA 按钮跳转

---

## 2. `src/config/plans.ts`

### 负责什么

这个文件负责所有套餐和价格逻辑，包括：

- 免费版 / 付费版 / 企业版
- 月付 / 年付
- 每个套餐的展示文案
- 每个套餐的功能列表
- Stripe Price ID 映射
- 哪个套餐是推荐套餐

### 什么时候改

下面这些情况要改：

- 新站价格不同
- 套餐层级不同
- 想删除某个套餐
- 想增加企业版或单次付费逻辑

### 怎么改

你最常改的是：

- `name`
- `description`
- `cta`
- `features`
- `prices.monthly.amount`
- `prices.yearly.amount`
- `stripePriceId`

例如你只想保留 `Free / Pro` 两档：

1. 删除 `starter` 或 `enterprise`
2. 保留 `free` 和 `pro`
3. 修改 `PlanKey` 类型
4. 同步检查 Billing 页面和 Stripe Checkout 允许的 planKey

### 特别注意

这个文件里的 Stripe Price ID 来自环境变量，例如：

- `NEXT_PUBLIC_STRIPE_STARTER_MONTHLY_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID`

如果你改了套餐名或层级，记得同步改：

- `.env.example`
- Vercel 里的环境变量
- Stripe 后台的价格配置

---

## 3. `src/modules/core-feature/config.ts`

### 负责什么

这个文件不是业务逻辑本身，而是“核心功能模块的元信息”，包括：

- 核心功能唯一标识 `key`
- 功能名 `name`
- 功能路由 `route`
- 功能说明 `shortDescription`
- 空状态文案
- 提交和完成时的埋点事件名

### 什么时候改

每次你把模板从一种产品换成另一种产品时，都应该先改这个文件。

### 怎么改

比如把文本生成器改成“AI 邮件生成器”：

```ts
export const coreFeature = {
  key: 'email-generator',
  name: 'AI Email Generator',
  route: '/email-generator',
  shortDescription:
    'Generate sales emails, follow-ups, and cold outreach drafts.',
  emptyStateTitle: 'Describe the email you need',
  emptyStateDescription:
    'Tell the AI who you are writing to, your goal, and the tone you want.',
  successEvent: 'email_generation_completed',
  submitEvent: 'email_generation_started',
} as const;
```

### 这个文件的作用

它会被多个地方复用：

- Dashboard 展示
- 埋点事件
- 核心功能页文案
- 页面跳转入口

所以它是“换产品时最先改的文件之一”。

---

## 4. `src/app/(generator)/text-generator/page.tsx`

### 负责什么

这是核心功能页的前端实现，主要负责：

- 输入框
- 提交行为
- 消息渲染
- 客户端埋点
- 调用后端接口

### 什么时候改

如果你的新产品核心功能页面还类似“输入 -> 输出”，那你很可能直接修改这个文件。  
如果产品类型差异很大，也可以新建一个新的页面目录替换它。

### 现在它在做什么

当前逻辑是：

1. 用户输入内容
2. 前端触发 `featureSubmitted` 埋点
3. `useChat()` 调 `/api/chat`
4. 后端返回流式结果
5. 前端触发 `featureCompleted` 埋点

### 怎么改

#### 场景 A：还是文本类产品

如果你只是把“AI 文本生成”换成“AI 小红书文案生成”：

- 可以保留整体结构
- 只改文案、placeholder、展示方式
- 后端继续用 `/api/chat`

#### 场景 B：不是聊天，而是表单型工具

比如“输入产品名、受众、关键词，输出广告文案”：

- 可以把 `GeneratorInput` 换成多字段表单
- 提交时把表单数据发到自定义 API
- 输出区域改成卡片或结构化结果

#### 场景 C：不是 AI 聊天，而是异步任务

比如“生成图片 / 视频 / 报告”：

- 这个页面要改成“提交任务 -> 轮询状态 -> 展示结果”
- 这时不要继续强依赖 `useChat`

### 建议

如果后续产品类型差异越来越大，推荐把这个目录直接重命名成你的业务目录，例如：

- `src/app/(generator)/resume-tool`
- `src/app/(generator)/ad-generator`
- `src/app/(generator)/seo-writer`

---

## 5. `src/app/api/chat/route.ts`

### 负责什么

这是当前核心功能的后端 API。  
它现在负责：

- 校验用户是否登录
- 读取前端消息
- 记录服务端埋点
- 调用 AI 模型
- 流式返回结果

### 什么时候改

只要你的核心功能后端逻辑变了，就要改这个文件。

### 适合修改的场景

- 改模型调用方式
- 改输入格式
- 加工具调用
- 加 RAG
- 加额度校验
- 加结果存库
- 改成结构化输出

### 当前逻辑简化理解

```ts
用户请求 -> 检查登录 -> 记埋点 -> 调用模型 -> 返回结果
```

### 怎么改

#### 场景 A：还是普通文本生成

你主要改：

- `PROMPT`
- 请求参数处理
- 返回前是否做清洗

#### 场景 B：做结构化输出

你可以把 `streamText` 改成更适合结构化结果的模式，或者先生成 JSON 再返回。

#### 场景 C：接知识库

你可以在调用模型前加：

- 查询数据库
- 查询向量库
- 拼接上下文

#### 场景 D：非 AI 工具

如果你做的是“普通后端业务”，这个文件甚至可以不再叫 `chat`，而是改成：

- `/api/resume/analyze`
- `/api/seo/generate`
- `/api/report/create`

---

## 6. `src/lib/ai/model.ts`

### 负责什么

这个文件只负责一件事：

- 定义当前核心功能默认用哪个模型

当前是：

```ts
openai('gpt-4o-mini')
```

### 什么时候改

- 想换更强模型
- 想换更便宜模型
- 想换别的供应商

### 怎么改

#### 改模型名

```ts
export const AI_MODEL = openai('gpt-4.1-mini', {
  structuredOutputs: true,
});
```

#### 改供应商

如果未来接别的 provider，可以在这里统一替换，不一定要碰页面层。

### 建议

把“模型切换”尽量收敛在这个文件，不要在多个业务文件里散着写模型名。

---

## 7. `src/lib/ai/prompts.ts`

### 负责什么

这个文件负责 AI 的系统提示词，也就是：

- AI 的角色是什么
- 应该如何输出
- 应该遵循什么规则

### 什么时候改

每当产品定位不同，几乎都要改。

### 怎么改

比如你做的是“SEO 标题生成器”，可以改成：

```ts
export const PROMPT = `
You are an SEO title generator.

Your responsibilities:
- Generate compelling SEO titles
- Keep titles concise
- Avoid clickbait
- Match the user's topic and audience
- Return multiple strong alternatives
`;
```

### 建议

如果你未来有多个核心功能，不要把所有 prompt 堆在一个文件里。  
可以按功能拆成多个 prompt 文件。

---

## 8. `.env.example`

### 负责什么

这个文件是“环境变量模板”，告诉你和团队：

- 项目依赖哪些外部服务
- 部署到 Vercel 时要配置哪些变量

### 什么时候改

当你增加新服务时要改，比如：

- Redis
- S3 / R2
- 向量库
- 第三方邮件服务
- 新的 AI Provider

### 怎么改

比如你加了 Resend 邮件：

```env
RESEND_API_KEY=
```

比如你加了对象存储：

```env
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET=
```

### 建议

每加一个新外部能力，都同步更新：

- `.env.example`
- Vercel 环境变量
- 文档

---

## 三、进阶修改位

如果你后续不是简单换文案，而是要扩展能力，下面这些文件也很重要。

## 9. `src/lib/db/schema.ts`

### 负责什么

数据库表结构定义。

当前已有：

- `users`
- `subscriptions`
- `usageEvents`

### 什么时候改

当你的新产品需要存自己的业务数据时要改。

### 例子

如果你做“简历优化工具”，可能加：

- `resumes`
- `resume_jobs`
- `resume_outputs`

如果你做“图片工具”，可能加：

- `image_jobs`
- `generated_images`

### 修改后别忘了

执行：

```bash
npm run db:push
```

---

## 10. `src/auth.ts`

### 负责什么

整个登录体系的核心配置。

当前它负责：

- Credentials 登录
- session 内容
- JWT 内容

### 什么时候改

当你要：

- 加 Google 登录
- 加 GitHub 登录
- 增加 role
- 调整 session 结构

### 怎么改

#### 增加 OAuth Provider

就在 `providers` 数组里增加对应 provider。

#### 增加角色字段

在 `jwt` 和 `session` callback 里继续塞字段。

---

## 11. `src/app/(generator)/dashboard/page.tsx`

### 负责什么

登录后的工作台首页。

它现在展示：

- 当前套餐
- 事件统计
- 最近活动
- 当前核心功能信息

### 什么时候改

如果你希望每个产品的 Dashboard 也更业务化，就改这里。

### 怎么改

比如：

- 简历产品展示“今日优化次数”
- SEO 工具展示“本周生成文章数”
- 图片工具展示“剩余额度”

---

## 12. `src/app/(generator)/billing/page.tsx`

### 负责什么

账单页和订阅页。

负责：

- 展示当前订阅
- 启动 Checkout
- 打开 Stripe Portal
- 展示可购买套餐

### 什么时候改

当你要：

- 调整套餐展示方式
- 增加一次性购买
- 增加积分包
- 增加配额说明

### 注意

如果只是价格变化，先改 `src/config/plans.ts`；  
只有展示逻辑变了，才需要改这个页面。

---

## 四、推荐修改顺序

以后每次起一个新站，我建议按这个顺序改：

### 第一步：改品牌

先改：

- `src/config/product.ts`

目标：

- 网站看起来先像你的新产品

### 第二步：改核心功能元信息

再改：

- `src/modules/core-feature/config.ts`

目标：

- 统一改名字、路由、埋点事件

### 第三步：改核心功能前后端

再改：

- `src/app/(generator)/text-generator/page.tsx`
- `src/app/api/chat/route.ts`
- `src/lib/ai/model.ts`
- `src/lib/ai/prompts.ts`

目标：

- 让产品真正开始工作

### 第四步：改套餐和支付

再改：

- `src/config/plans.ts`
- `.env.example`

目标：

- 定好定价策略和 Stripe 对接

### 第五步：改数据结构

如果新产品需要存更多业务数据，再改：

- `src/lib/db/schema.ts`

### 第六步：改 Dashboard 和 Billing 展示

如果要更贴近你的产品，再改：

- `src/app/(generator)/dashboard/page.tsx`
- `src/app/(generator)/billing/page.tsx`

---

## 五、三种常见改法示例

## 场景 1：文本类 AI 工具

例如：

- 标题生成器
- 小红书文案生成器
- 邮件生成器

主要改：

- `src/config/product.ts`
- `src/modules/core-feature/config.ts`
- `src/lib/ai/prompts.ts`
- `src/app/(generator)/text-generator/page.tsx`
- `src/app/api/chat/route.ts`

这种改法最轻。

## 场景 2：表单型 AI 工具

例如：

- 简历优化
- 营销文案生成
- SEO Brief 生成

主要改：

- `src/app/(generator)/text-generator/page.tsx`
- `src/app/api/chat/route.ts`
- 可能新增数据库表

这种改法会比纯聊天型多一点表单结构设计。

## 场景 3：异步任务型 AI 工具

例如：

- 图片生成
- 视频生成
- 长报告生成

除了上面的文件，还常常需要新增：

- job 表
- 任务状态接口
- 轮询或 webhook
- 文件存储

这种情况就不能只把它当“聊天页换 prompt”来做。

---

## 六、你可以把它理解成什么

这套模板可以理解成：

- `product.ts` 是品牌层
- `plans.ts` 是商业层
- `core-feature/config.ts` 是产品定义层
- `text-generator/page.tsx` 是前端功能层
- `api/chat/route.ts` 是后端功能层
- `model.ts + prompts.ts` 是 AI 行为层
- `schema.ts` 是数据层
- `auth.ts` 是账户层

以后你每做一个新站，本质上就是在这几层里替换少量内容。

---

## 七、一句话记忆版

如果你只想记最核心的逻辑，可以记成下面这句：

**换品牌改 `product.ts`，换价格改 `plans.ts`，换功能改 `core-feature + 页面 + API + prompt`，换数据改 `schema.ts`。**
