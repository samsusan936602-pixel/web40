# SOLEDEPT — Premium Footwear Care & Organization
## 交接近档 / Handoff Document

### 项目概述
- **品牌名:** SOLEDEPT
- **品类:** Premium Footwear Care & Organization (鞋履护理)
- **技术栈:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand
- **部署:** 静态导出 / Vercel / 自有服务器
- **工作目录:** E:\web\web40

---

### 当前状态: BUILD PASSED ✅

```
Next.js 16.3.0 — Build PASSED
102 static pages generated (79 product pages + 23 other pages)
0 errors, 0 warnings
```

---

### 已完成的工作

#### 1. 项目初始化
- Next.js 16 App Router + TypeScript + Tailwind CSS v4
- 依赖: framer-motion, zustand, lucide-react, sharp (dev)
- 字体: Familjen Grotesk (标题) + Manrope (正文) — Google Fonts

#### 2. 设计系统
- **配色:**
  - Dark: #0F0F0F (Header/Footer/CTA)
  - Gold: #C9A227 (高亮/价格/图标)
  - Surface: #FAFAF8 (页面背景)
  - Surface Alt: #F2EFE8 (卡片背景)
  - Ink: #1A1A1A (正文)
  - Ink Secondary: #6B6B6B (次要文字)
  - Success: #2D7A3D / Error: #C0392B
  - Border: #E5E2DA
- **CSS架构:** globals.css 使用 `@layer components` (btn-*, card-hover, prose-product等) 和 `@layer utilities` (动画类, shimmer等)
- **动画:** fadeInUp, fadeIn, scaleIn, float, shimmer, glow, spin

#### 3. 产品数据 (79个真实产品)
- **数据来源:** 4个Shopify店铺的 products.json
  - reshoevn8r.com (186 products)
  - jasonmarkk.com (41 products)
  - sneakerlab.com (31 products)
  - crepprotect.com (40 products)
- **分类分布:**
  - sneaker-care: 15
  - shoe-storage: 15
  - leather-care: 10
  - care-kits: 15
  - suede-care: 12
  - travel: 12
- **每个产品包含:** 标题、描述(无截断)、2-6张本地化图片、3个变体(部分unavailable)、SKU、价格
- **低价商品:** Pre-Treated Laces $5, BRASS BRISTLE BRUSH $4.88
- **已清除:** 所有二手鞋/新鞋(非护理产品)、礼品卡、重复产品
- **抓取脚本:** scripts/rebuild-products.mjs (可重新运行)

#### 4. 图片资产
- **408张唯一图片**, 0重复
- **全部本地化**到 public/products/
- **WebP优化:** 84张大图已用sharp转为WebP (总大小从96MB降至73MB)
- **0个cdn.shopify.com引用**残留
- **0个缺失文件**

#### 5. 页面清单 (23页 + 79产品页 = 102页)
| 页面 | 路径 | 状态 |
|---|---|---|
| 首页 | / | ✅ 8区段: Hero→Trust→Categories→Featured→Guide→Proof→Story→Newsletter |
| Shop | /shop | ✅ 分类筛选+排序+Suspense懒加载 |
| 产品详情 | /product/[slug] | ✅ generateStaticParams+图片画廊+变体选择 |
| 购物车 | /cart | ✅ Zustand+免运费门槛 |
| 结账 | /checkout | ✅ 三步表单+订单确认+清空购物车 |
| 登录 | /auth/login | ✅ 前端表单+接口预留 |
| 注册 | /auth/register | ✅ 密码匹配验证 |
| About | /about | ✅ |
| Contact | /contact | ✅ 联系表单 |
| FAQ | /faq | ✅ 手风琴+FAQPage JSON-LD |
| 9个政策页 | /policies/* | ✅ 见下文 |

#### 6. 政策合规 (9/9页, 美国市场)
| 政策页 | 关键内容 |
|---|---|
| Shipping Policy | 运费/处理时间1-2天/运输时间3-7天 |
| Returns Policy | **7天退货窗口** (非30天), 非退货品清单 |
| Refund Policy | 退款流程/时间线5-7天/部分退款/取消订单 |
| Privacy Policy | CCPA合规, Do Not Sell My Info, Right to Delete |
| Terms of Service | JAMS仲裁, 集体诉讼豁免, 特拉华州法律, 责任限制 |
| Warranty Policy | 电子12月(1 year)/非电子90天(90 day) |
| Cookie Policy | Cookie类型/第三方/浏览器管理 |
| Prop 65 Warning | 加州化学品警告, OEHHA链接 |
| Accessibility Statement | WCAG 2.1 AA |

#### 7. 组件清单
- **Layout:** Header (sticky+搜索) / Footer (4列+支付图标) / CartDrawer (居中弹窗) / CookieBanner ("Got it") / SearchModal (实时搜索)
- **Product:** ProductCard (hover+quick add) / ProductDetail (画廊+变体+数量)
- **Sections:** HomeHero (粒子动画) / TrustBar / CategoryGrid / FeaturedProducts / ContentGuide / BrandProof / BrandStory / Newsletter
- **Payment:** PaymentIcons (7个SVG: Visa/Mastercard/AmEx/PayPal/ApplePay/GooglePay/Discover)
- **SEO:** StructuredData (ProductJsonLd + BreadcrumbJsonLd + FaqJsonLd)
- **UI:** Toast (success/error/info) / ScrollReveal

#### 8. SEO
- sitemap.ts ✅ (自动生成所有页面URL)
- robots.txt ✅ (指向sitemap)
- icon.svg ✅
- OpenGraph + Twitter Card ✅
- generateMetadata (每产品独立meta) ✅
- Structured Data: Product + BreadcrumbList + FAQPage JSON-LD ✅
- next.config.ts: images.remotePatterns 仅 unsplash

#### 9. 后端接口预留
- `POST /api/auth/login` — 登录
- `POST /api/auth/register` — 注册
- `POST /api/contact` — 联系表单
- `POST /api/checkout` — 结账
- `POST /api/newsletter` — 订阅

---

### 待完成的工作

#### 部署前必须替换的占位信息
- [ ] 公司注册名和地址 (当前: Soledept LLC, 1209 Orange Street, Suite 300, Wilmington, DE 19801)
- [ ] 支付网关API密钥
- [ ] 邮件服务配置 (SMTP)
- [ ] Google Analytics ID
- [ ] Facebook Pixel ID
- [ ] 域名DNS指向
- [ ] SSL证书
- [ ] 客服电话和邮箱 (当前: support@soledept.com, +1 (800) 555-0199)
- [ ] 社交媒体账号链接 (当前已移除社媒按钮)

#### 功能增强 (可选)
- [ ] 产品评价/评分系统 (当前未包含, 要求不编造)
- [ ] 用户账户页面 (订单历史/收藏夹)
- [ ] 实际支付集成 (Stripe/PayPal)
- [ ] 邮件订阅实际后端
- [ ] 图片进一步压缩 (当前73MB, 可用next/image组件自动优化)
- [ ] 产品筛选增加价格区间
- [ ] 多语言支持

#### 已知限制
1. **产品数79个** (要求70+, 已满足, 但leather-care仅10个)
2. **leather-care分类偏少** (仅10个产品, 其他分类10-15个)
3. **图片大小** (73MB, 4张>1MB的图片未优化 — GIF/特殊格式)
4. **无实际后端** (所有表单提交仅显示Toast, 无实际数据持久化)
5. **无产品评价** (要求不编造评价)

---

### 关键文件路径
```
src/
├── app/
│   ├── globals.css          # CSS变量+@layer components+utilities
│   ├── layout.tsx           # 根布局 (字体+Header+Footer+CartDrawer+CookieBanner+Toast)
│   ├── page.tsx             # 首页 (8区段)
│   ├── sitemap.ts           # 自动生成sitemap
│   ├── icon.svg             # favicon
│   ├── shop/page.tsx        # Shop页 (Suspense)
│   ├── product/[slug]/page.tsx  # 产品详情 (generateStaticParams)
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── auth/login/page.tsx
│   ├── auth/register/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── faq/page.tsx
│   └── policies/
│       ├── PolicyLayout.tsx
│       ├── shipping/page.tsx
│       ├── returns/page.tsx
│       ├── refund/page.tsx
│       ├── privacy/page.tsx
│       ├── terms/page.tsx
│       ├── warranty/page.tsx
│       ├── cookie/page.tsx
│       ├── prop-65/page.tsx
│       └── accessibility/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # sticky+搜索+购物车角标
│   │   ├── Footer.tsx       # 4列+支付图标+footerLinks
│   │   ├── CookieBanner.tsx # "Got it"按钮
│   │   └── SearchModal.tsx  # 实时搜索弹窗
│   ├── sections/
│   │   ├── HomeHero.tsx     # 全屏暗色+粒子动画
│   │   ├── TrustBar.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── ContentGuide.tsx
│   │   ├── BrandProof.tsx
│   │   ├── BrandStory.tsx
│   │   └── Newsletter.tsx
│   ├── product/
│   │   ├── ProductCard.tsx  # hover+quick add
│   │   └── ProductDetail.tsx # 画廊+变体+数量
│   ├── cart/
│   │   ├── CartDrawer.tsx   # 居中弹窗+免运费进度条
│   │   ├── CartPage.tsx
│   │   └── CheckoutPage.tsx # 三步表单
│   ├── payment/
│   │   └── PaymentIcons.tsx # 7个SVG图标
│   ├── seo/
│   │   └── StructuredData.tsx # Product+Breadcrumb+FAQ JSON-LD
│   ├── ui/
│   │   └── Toast.tsx
│   └── animations/
│       └── ScrollReveal.tsx
├── config/
│   └── site.ts              # 站点配置+分类定义+navLinks+policyLinks+footerLinks
├── lib/
│   ├── types.ts             # TypeScript类型定义
│   ├── utils.ts             # formatPrice, classNames, cleanDescription等
│   ├── store.ts             # Zustand (cart+toast)
│   └── data/
│       └── products.ts      # 79个产品数据 (从Shopify抓取)
scripts/
├── rebuild-products.mjs     # 重新抓取+分类+去重+本地化产品数据
├── download-images.mjs      # 下载Shopify CDN图片到本地
├── optimize-images.mjs      # sharp WebP优化
├── audit.mjs                # 产品审计脚本
├── check-policies.mjs       # 政策合规检查脚本
├── dedup.mjs                # 去重脚本
└── *.json                   # Shopify原始数据缓存
public/
├── products/                # 408张本地化产品图片
└── robots.txt
next.config.ts               # images.remotePatterns (仅unsplash)
```

---

### 配置文件
- **siteConfig:** `src/config/site.ts`
  - name: "SOLEDEPT"
  - freeShippingThreshold: 75
  - defaultShippingCost: 7.99
  - returnWindowDays: 7
  - warrantyElectronicMonths: 12
  - warrantyNonElectronicDays: 90
  - address: 1209 Orange Street, Suite 300, Wilmington, DE 19801, US
  - email: support@soledept.com
  - phone: +1 (800) 555-0199
  - company: Soledept LLC

### 常用命令
```bash
# 开发
npm run dev

# 构建
npx next build

# 重新抓取产品数据
node scripts/rebuild-products.mjs

# 优化图片
node scripts/optimize-images.mjs

# 审计
node scripts/audit.mjs
node scripts/check-policies.mjs
```

### 重要规则 (后续网站也需遵循)
1. 退货窗口 **7天** (非30天)
2. 无社媒按钮
3. 支付方式用 **SVG图标** (非文字)
4. 必须有 **$3.99-$6.99** 低价商品
5. 产品数 **≥70**
6. 每产品 **≥3变体**, 部分 unavailable
7. 每产品 **≥2张** 真实图片
8. **无30-day** 文字
9. Footer 必须有: Do Not Sell / Prop 65 / Cookie / Accessibility
10. 不编造评价/评分/ASIN/注册号
