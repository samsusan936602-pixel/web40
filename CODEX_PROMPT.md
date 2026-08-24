# Codex 继续工作提示词

## 项目背景

你正在接手一个已基本完成的独立电商网站项目 **SOLEDEPT** (Premium Footwear Care & Organization)。项目位于 `E:\web\web40`，使用 Next.js 16 + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand。

**当前状态:** Build PASSED, 102 static pages, 0 errors。详细交接信息请阅读 `HANDOFF.md`。

## 你的任务

根据用户指示继续完善网站。以下是关键约束和注意事项：

### 硬性规则 (不可违反)
1. **退货窗口 7 天** — 全站不可出现 "30-day" 字样
2. **无社媒按钮** — Footer/Header/任何页面不得有 Instagram/Twitter/Facebook/TikTok/YouTube 链接
3. **支付方式用 SVG 图标** — Visa/Mastercard/AmEx/PayPal/ApplePay/GooglePay/Discover，不写文字
4. **必须有 $3.99-$6.99 低价商品** — 与鞋履护理相关
5. **产品数 ≥ 70** — 当前 79 个
6. **每产品 ≥ 3 变体** — 部分 unavailable
7. **每产品 ≥ 2 张真实图片** — 无 SVG 占位图
8. **不编造** 评价/评分/ASIN/公司注册号/EIN
9. **Footer 必须包含:** Do Not Sell My Info / Prop 65 Warning / Cookie Policy / Accessibility
10. **政策页公司信息一致:** Soledept LLC, 1209 Orange Street, Suite 300, Wilmington, DE 19801, US
11. **checkout/login/register 页面** 不得有 demo/development/preview 提示文字
12. **产品图片必须与产品高度相关** — 不可用无关图片补充，不可跨产品复用

### CSS 架构注意
- `globals.css` 中自定义类在 `@layer components` (btn-*, card-hover, prose-product等) 和 `@layer utilities` (动画类) 中
- Tailwind v4 的 utility 类可以覆盖 components 层
- `.btn-outline` 使用 `border: 2px solid currentColor` 以适配深色背景

### 产品数据
- 数据文件: `src/lib/data/products.ts` (79个真实产品，从Shopify抓取)
- 重新抓取脚本: `node scripts/rebuild-products.mjs`
- 图片在 `public/products/` (408张，已WebP优化，全部本地化)
- **不含二手鞋/新鞋** — 只有护理产品

### 分类 (6个)
1. sneaker-care (15 products) — icon: Sparkles
2. leather-care (10 products) — icon: Footprints
3. suede-care (12 products) — icon: Brush
4. shoe-storage (15 products) — icon: Package
5. travel (12 products) — icon: Plane
6. care-kits (15 products) — icon: LayoutGrid

### 后端接口预留
- POST /api/auth/login
- POST /api/auth/register
- POST /api/contact
- POST /api/checkout
- POST /api/newsletter

### 待完成工作
参见 `HANDOFF.md` 中的"待完成的工作"部分。主要涉及：
1. 部署前替换占位信息 (公司名/地址/邮箱/电话/支付密钥等)
2. 可选功能增强 (评价系统/账户页面/支付集成等)
3. leather-care 分类产品偏少 (仅10个)

### 常用命令
```bash
npm run dev          # 开发服务器
npx next build       # 构建验证
node scripts/audit.mjs         # 产品审计
node scripts/check-policies.mjs # 政策合规检查
```

### 关键配置
- 配色: Dark #0F0F0F + Gold #C9A227 + Surface #FAFAF8
- 字体: Familjen Grotesk (标题) + Manrope (正文)
- 免运费门槛: $75
- 运费: $7.99
- 退货: 7天
- 保修: 电子1年 / 非电子90天
