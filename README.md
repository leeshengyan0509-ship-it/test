# 🚀 AI Cover Letter Generator — 完整赚钱套件

这是一个**可以直接上线收美元**的 AI 求职信生成器。
用户付 **$3.99** 解锁,你赚的几乎是纯利(Gemini API 免费,Stripe 仅扣 ~$0.42 手续费)。

> 🇲🇾 马来西亚作者友好:Stripe 支持马来西亚收款,可直接收 USD 提现到本地银行。
> 💸 **零启动成本**:Gemini AI 免费,Vercel 部署免费,Stripe 注册免费。

---

## 📋 你拥有什么

```
test/
├── app/
│   ├── page.tsx              # 落地页(Hero+功能+定价+FAQ)
│   ├── generate/page.tsx     # 求职信生成页
│   ├── success/page.tsx      # 付款成功页
│   ├── api/
│   │   ├── generate/route.ts # 调用 Gemini 生成
│   │   ├── checkout/route.ts # 创建 Stripe 付款链接
│   │   └── webhook/route.ts  # 接收 Stripe 付款通知
│   ├── layout.tsx
│   └── globals.css
├── package.json
├── .env.example              # 环境变量模板
└── README.md                 # 你正在看的文件
```

---

## 🎯 上线流程总览(预计 2-3 小时)

```
  注册账号 (15分钟)        上线网站 (15分钟)         开始赚钱
  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐
  │ ① Gemini     │ ──────> │ ④ 推到       │ ──────> │ ⑦ 推广引流   │
  │   (免费)     │         │   GitHub     │         │   赚 $3.99/单│
  │ ② Stripe     │         │ ⑤ Vercel部署 │         │              │
  │ ③ Vercel     │         │ ⑥ 配置域名   │         └──────────────┘
  └──────────────┘         └──────────────┘
```

---

## ⚡ 第一步:本地跑起来(15 分钟)

### 1.1 在你的电脑安装 Node.js
- 去 https://nodejs.org/ 下载 **LTS 版本**
- 一路下一步装好

### 1.2 把项目下载到本地
打开终端(Mac: Terminal / Windows: PowerShell),运行:
```bash
git clone https://github.com/leeshengyan0509-ship-it/test.git
cd test
npm install
```

### 1.3 创建 `.env.local` 文件
复制 `.env.example` 为 `.env.local`:
```bash
cp .env.example .env.local
```
现在用记事本/VSCode 打开 `.env.local`,**先放着**,下面会一步步教你拿密钥。

### 1.4 启动本地预览(暂时还不能用,要先填密钥)
```bash
npm run dev
```
打开 http://localhost:3000 — 你应该能看到落地页 ✨

---

## 🔑 第二步:注册并获取 API 密钥

### 2.1 Google Gemini(必需,负责生成内容,**完全免费**)
1. 用 Gmail 访问: https://aistudio.google.com/app/apikey
2. 同意条款,点 **"Create API key"**
3. 选 **"Create API key in new project"**
4. 复制 `AIzaSy_xxxxx` 粘贴到 `.env.local` 的 `GEMINI_API_KEY=`

> 💡 免费额度: **每分钟 15 次, 每天 1500 次**,够你卖几百单/天。
> 💡 不需要信用卡,不需要充值,马来西亚 Gmail 直接可用。

### 2.2 Stripe(必需,负责收钱)
1. 访问 https://dashboard.stripe.com/register
2. 注册时选 **Malaysia** 作为国家
3. 填写公司/个人资料(可以选个人 Sole proprietor)
4. 进入 Dashboard → 左上角切换到 **Test mode**(开关在右上角)
5. 拿密钥:Developers → API keys
   - `Publishable key` → 复制 `pk_test_xxx` 到 `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=`
   - `Secret key` → 复制 `sk_test_xxx` 到 `STRIPE_SECRET_KEY=`

> ⚠️ 测试模式可以用假信用卡 `4242 4242 4242 4242` 跑通流程。
> 等你拿到第一个真实订单想法时,再切换到 **Live mode** 用真实密钥替换。

### 2.3 测试本地流程
重启 `npm run dev`,然后:
1. 打开 http://localhost:3000
2. 点 "Generate My Cover Letter"
3. 粘贴任意简历和职位描述
4. 点 "Free Preview" — 应该看到 AI 生成的短求职信 ✅
5. 点 "Unlock full letter — $3.99" — 跳到 Stripe 付款页
6. 用测试卡 `4242 4242 4242 4242`,日期填未来,CVC 任意 3 位
7. 付款成功跳到 `/success` 页面 ✅

**如果都通过 → 你的产品已经能赚钱了!** 🎉

---

## 🌍 第三步:部署到 Vercel(让全世界访问)

### 3.1 推送代码到 GitHub
本仓库 `leeshengyan0509-ship-it/test` 已经存在,直接推送即可。
我已经帮你推送好了,跳到 3.2。

### 3.2 部署到 Vercel
1. 访问 https://vercel.com/signup,**用 GitHub 账号登录**
2. 点 **Add New → Project**
3. 选你的 `test` repo → Import
4. 进入 **Environment Variables**,把 `.env.local` 里的所有变量逐个粘贴:
   - `GEMINI_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `NEXT_PUBLIC_SITE_URL`(暂填 `https://你的项目名.vercel.app`)
   - `PRICE_AMOUNT_CENTS`(填 `399`)
   - `STRIPE_WEBHOOK_SECRET`(下一步配)
5. 点 **Deploy**,2 分钟后完成 ✅
6. 你会拿到一个网址如 `https://test-xxx.vercel.app`

### 3.3 配置 Stripe Webhook
1. 进 Stripe Dashboard → Developers → Webhooks → **Add endpoint**
2. URL 填:`https://你的vercel网址.vercel.app/api/webhook`
3. Events 选:`checkout.session.completed`
4. 点 Add → 拿到 **Signing secret**(`whsec_xxx`)
5. 回 Vercel → Settings → Environment Variables → 更新 `STRIPE_WEBHOOK_SECRET`
6. 在 Deployments 页面点 **Redeploy**

### 3.4 (可选)绑定自定义域名
- 去 Namecheap/GoDaddy 买域名(约 $10/年),例如 `coverai.io`
- Vercel → Settings → Domains → Add
- 按提示改 DNS 记录

---

## 💰 第四步:开始引流赚钱

你的产品已经上线!现在的关键是**让目标用户找到它**。

### 免费引流渠道(零成本)
| 渠道 | 怎么做 | 转化率 |
|------|--------|--------|
| **Reddit** | 在 r/jobs, r/cscareerquestions, r/resumes 分享你的工具(注意社区规则,先贡献再推广) | ⭐⭐⭐⭐ |
| **LinkedIn** | 发帖分享"我用 AI 帮 100 人写求职信"故事 | ⭐⭐⭐⭐⭐ |
| **TikTok** | 录"AI 30 秒写求职信"短视频 | ⭐⭐⭐⭐⭐ |
| **Twitter/X** | 发求职 tips 帖,落款放工具链接 | ⭐⭐⭐ |
| **Indie Hackers** | 发 launch 帖,社区互相支持 | ⭐⭐⭐ |
| **Product Hunt** | 选周二上线,目标 Top 5 | ⭐⭐⭐⭐ |
| **SEO 博客** | 写"如何写好求职信"系列文章,文末导流 | ⭐⭐⭐(慢但持续) |

### 付费引流(有效但需小预算)
- **Google Ads** 关键词:"cover letter generator", "ai cover letter"
- **Reddit Ads** 投放求职社区
- 预算建议:先 $30 测试,找到 ROI > 1 的渠道再加大

### 🎯 增长公式
```
日访问 1000 → 注册/试用 100(10%) → 付费 5(5%) → 收入 $20/天
日访问 5000 → 注册 500 → 付费 25 → 收入 $100/天 ≈ RM 14000/月 💰
```

---

## 🛠 进阶优化(等有第一笔收入后再做)

- [ ] 加用户登录(Supabase Auth,免费 50K 用户)
- [ ] 加历史记录(用户能看到之前的信)
- [ ] 加更多模板(求职信、辞职信、推荐信、感谢信)
- [ ] 加多语言(中文、日文、马来文)
- [ ] 加 PDF 下载
- [ ] A/B 测试定价($2.99 vs $3.99 vs $4.99)
- [ ] 加 Google Analytics 看转化漏斗

---

## ❓ 常见问题

**Q: 马来西亚能用 Stripe 吗?**
A: 可以。Stripe 2024 年起支持马来西亚商户,可直接 settle 到本地银行。

**Q: 不用 Stripe 行吗?**
A: 行,可以替换成 Lemon Squeezy(对个人开发者友好)或 Paddle。代码主要改 `app/api/checkout/route.ts`。

**Q: OpenAI 用量怎么控制?**
A: 我们用的是 Gemini(免费)。如果未来想升级到 OpenAI,在 dashboard 设 monthly limit。

**Q: Gemini 免费额度够用吗?**
A: 每天 1500 次生成,假设每个用户平均生成 3 次,够 500 个用户/天。等真的爆单再升级到 Gemini Pro 付费版($0.075 / 1M tokens,依然便宜得离谱)。

**Q: 怕被恶意调用 API 怎么办?**
A: 加 rate limit(用 Upstash Redis,免费),或要求用户先付款才能 generate。

**Q: 需要注册公司吗?**
A: 起步阶段不需要。Stripe 个人账号能跑;等月入 $1000+ 再考虑注册 Sdn Bhd。

---

## 📞 我帮你做了什么

✅ 落地页(SEO 优化 + 转化按钮)
✅ AI 求职信生成器(Google Gemini 1.5 Flash, **完全免费**)
✅ Stripe 付款集成(测试 + 生产)
✅ 付款成功页
✅ Webhook 处理付款通知
✅ Tailwind 美化样式
✅ TypeScript 类型安全
✅ 详细中文部署文档(就是你现在看的)

**祝你尽快赚到第一桶金!** 🚀💰

如果有任何问题(密钥怎么填、Vercel 报错、引流怎么做),
直接回到 Kiro 对话框问我即可。
