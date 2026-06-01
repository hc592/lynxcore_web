# 凌芯智能 LynxCore 官网静态页

本目录包含一个静态单页官网实现，内容依据：

- `网站内容与框架_V2.0.md`
- `网站内容文字_V2.0（标注插图版）.docx`
- `插图.zip` / `resource/image`

## 文件结构

```text
.
├── index.html
├── products.html
├── solutions.html
├── cases.html
├── about.html
├── contact.html
├── styles.css
├── script.js
└── resource/
    └── image/
```

## 本地预览

可直接打开 `index.html`，也可以在本目录运行一个静态服务：

```powershell
python -m http.server 4173
```

然后访问 `http://localhost:4173/`。

## 已实现

- 独立页面导航：首页、产品与技术、解决方案、典型案例、关于我们、联系我们。
- 深色科技风主题、毛玻璃卡片、hover 发光、滚动渐显、数字递增。
- 合作模式 tabs、方案演示弹窗、预约诊断表单前端校验与成功提示。
- 第二份 docx 中的主要文字内容均已出现在页面对应板块。
- 图片素材已放入 `resource/image` 并在页面中按行业、产品、团队、案例使用。

## 说明

当前版本为静态前端页，没有接入 Supabase、Resend 或真实后端接口。表单提交使用前端模拟成功反馈，便于本地展示与验收。
