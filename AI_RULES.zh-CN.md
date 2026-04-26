基于这个模板做一个新产品，不要重构平台层。
只允许优先修改下面这些位置：

1. src/config/product.ts
2. src/config/plans.ts
3. src/modules/core-feature/config.ts
4. src/app/(generator)/text-generator/page.tsx
5. src/app/api/chat/route.ts
6. src/lib/ai/model.ts
7. src/lib/ai/prompts.ts

目标产品：
- 产品名：
- 目标用户：
- 核心功能：
- 输入是什么：
- 输出是什么：
- 定价方案：
- 是否保留 Stripe：
- 是否保留当前 Dashboard：

规则：
- 不要改认证系统，除非我明确要求
- 不要改 Stripe 路由，除非我明确要求
- 不要改数据库 schema，除非核心功能确实需要
- 优先复用现有组件
- 保持可以部署到 Vercel
- 所有新增环境变量都要同步更新 .env.example
- .env.example 里的每一个环境变量都必须带中文注释，新增变量也必须补用途注释
- 如果新增业务表，要同步更新 src/lib/db/schema.ts
- README.zh-CN.md 和 CUSTOMIZATION_GUIDE.zh-CN.md 中有这个模版项目的规范
