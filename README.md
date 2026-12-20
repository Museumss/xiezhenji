# 暖影 LUMIÉRE · 写真集网站

一个优雅暖色调的摄影写真集网站，使用纯 HTML / CSS / JavaScript 构建，图片来自 Unsplash，可免费部署到 Cloudflare Pages。

## ✨ 特性

- 优雅暖色调设计，杂志画报质感
- 响应式布局，适配手机 / 平板 / 桌面
- 作品分类筛选（人像 / 光影 / 旅途 / 静物）
- 图片灯箱预览，支持键盘左右切换与 ESC 关闭
- 滚动显现动画、数字滚动统计、视差引言区
- 移动端汉堡菜单
- 无需构建工具，纯静态资源

## 📁 项目结构

```
lumi-gallery/
├── index.html      # 主页面
├── css/
│   └── style.css   # 样式文件
├── js/
│   └── main.js     # 交互逻辑与作品数据
└── README.md       # 说明文档
```

## 🚀 部署到 Cloudflare Pages（连接 GitHub 自动部署）

### 第一步：推送代码到 GitHub

本项目代码会由助手推送到你授权的 GitHub 仓库。你也可以手动操作：

```bash
git init
git add .
git commit -m "Initial commit: LUMIÉRE gallery"
git branch -M main
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

### 第二步：在 Cloudflare Pages 创建项目

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 左侧菜单选择 **Workers & Pages** → **创建** → **Pages** → **连接 Git**
3. 选择 **GitHub**，首次使用需授权 Cloudflare 访问你的 GitHub 仓库
4. 选择刚才推送的仓库，点击 **开始设置**
5. 填写构建配置：

| 配置项 | 值 |
|--------|-----|
| 项目名称 | `lumiere-gallery`（可自定义） |
| 生产分支 | `main` |
| 构建命令 | **留空**（纯静态网站无需构建） |
| 构建输出目录 | **留空** 或填 `/` |
| 根目录 | `/`（保持默认） |

6. 点击 **保存并部署**

### 第三步：等待部署完成

Cloudflare 会自动拉取代码并部署，通常 1-2 分钟即可完成。部署成功后你会获得一个 `*.pages.dev` 的免费域名，例如：

```
https://lumiere-gallery.pages.dev
```

之后每次向 GitHub 仓库 `main` 分支推送代码，Cloudflare 都会自动重新部署。

### （可选）绑定自定义域名

1. 在 Cloudflare Pages 项目页面 → **自定义域** → **设置自定义域**
2. 输入你拥有的域名（如 `gallery.example.com`）
3. 按提示在 DNS 添加 CNAME 记录，等待解析生效即可

## 🎨 自定义修改

### 更换照片

编辑 `js/main.js` 顶部的 `photos` 数组，每个作品对象包含：

```js
{
  id: 1,                    // 唯一编号
  category: 'portrait',     // 分类：portrait/light/travel/still
  categoryName: '人像写真',  // 分类显示名
  title: '午后的光',         // 作品标题
  size: 'tall',             // 尺寸：tall/wide/normal/half
  url: '图片地址'            // 图片 URL
}
```

分类对应：`portrait` 人像、`light` 光影、`travel` 旅途、`still` 静物。

如需使用本地照片，把图片放到项目目录（如 `images/`），然后把 `url` 改为相对路径（如 `images/photo1.jpg`），推送后 Cloudflare 会自动部署。

### 修改配色

编辑 `css/style.css` 顶部的 `:root` 变量，例如：

```css
--accent: #b8895a;   /* 主题强调色 */
--bg-cream: #f7f3ed; /* 浅色背景 */
--bg-dark: #2b2723;  /* 深色背景 */
```

### 修改文字

在 `index.html` 中直接编辑标题、简介、联系方式等文案。联系邮箱位于联系区：

```html
<a href="mailto:hello@lumiere.studio" class="contact-btn">...</a>
```

## 📄 许可

本项目仅供学习与个人使用。图片素材来自 Unsplash，遵循 Unsplash License。
