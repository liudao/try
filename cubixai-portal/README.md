# CubixAI 公司门户网站 / Company Portal

CubixAI 的企业门户网站,基于 **Next.js 14 (App Router) + TypeScript + Tailwind CSS** 构建,内置 **中英双语 (i18n)**。

## 页面 / Pages

| 路由 | 说明 |
|------|------|
| `/zh`, `/en` | 首页 Home |
| `/[lang]/products` | 产品 Products |
| `/[lang]/about` | 关于我们 About |
| `/[lang]/contact` | 联系我们 Contact(含表单) |

访问根路径 `/` 会自动重定向到默认语言 `/zh`。

## 本地开发 / Development

```bash
cd cubixai-portal
npm install
npm run dev      # http://localhost:3000
```

## 构建 / Build

```bash
npm run build
npm run start
```

## 国际化 / i18n

语言文案集中在 `i18n/dictionaries/{zh,en}.json`,两份文件结构保持一致。
新增语言:在 `i18n/config.ts` 的 `locales` 中添加,并补充对应字典即可。

## 目录结构

```
cubixai-portal/
├── app/
│   ├── layout.tsx              # 根布局
│   ├── page.tsx                # / → /zh 重定向
│   └── [lang]/
│       ├── layout.tsx          # 语言布局 + 导航/页脚
│       ├── page.tsx            # 首页
│       ├── about/page.tsx
│       ├── products/page.tsx
│       └── contact/page.tsx
├── components/                 # Navbar / Footer / ContactForm / ...
└── i18n/                       # 语言配置与字典
```

> 注:联系表单目前为前端演示(提交后显示成功提示),尚未接入后端,可后续对接邮件 / CRM。
