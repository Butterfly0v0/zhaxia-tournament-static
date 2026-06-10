# 炸虾格斗会 · 静态展示站

纯静态 Next.js 站点，用于 GitHub Pages / Cloudflare Pages 等托管。数据来自 `content/*.json`，**无需数据库、登录或后端**。

与 [动态主站](https://github.com/Butterfly0v0/zhaxia-tournament) 分离：主站负责报名与管理；本仓库只展示排行榜、赛事与成绩查询。

## 快速开始

```bash
npm install
npm run dev
```

本地开发：http://localhost:3000

构建静态文件：

```bash
npm run build
# 输出目录 out/
```

## 编辑数据

所有内容在 `content/` 目录，初始为空数组 `[]`：

| 文件 | 说明 |
|------|------|
| `site.json` | 站点标题、描述、`mainSiteUrl`（指向动态主站报名页） |
| `games.json` | 游戏项目 |
| `tiers.json` | 赛事等级（仅展示名称） |
| `players.json` | 选手资料 |
| `tournaments.json` | 赛事、报名名单、名次与积分 |

完整字段示例见 `content/example.json`。编辑 JSON 后重新 `npm run build` 即可更新网站。

### 积分与排名

排名由 `tournaments.json` 中 **status 为 `COMPLETED`** 的赛事、`placements` 数组自动汇总，无需单独维护排行榜文件。

## 部署到 GitHub Pages

1. 在 GitHub 创建新仓库（如 `zhaxia-tournament-static`），推送本目录代码
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**
3. 推送至 `main` 分支后，`.github/workflows/deploy-pages.yml` 会自动构建并发布

站点地址：`https://<用户名>.github.io/<仓库名>/`

若使用自定义域名，构建时**不要**设置 `NEXT_PUBLIC_BASE_PATH`。

### 本地模拟 GitHub Pages 路径

```bash
# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/zhaxia-tournament-static"; npm run build
```

## 目录结构

```
content/          # 站点数据（JSON）
src/app/          # 页面（首页、排行榜、查询、游戏、赛事）
src/components/   # UI 组件
src/lib/          # 数据读取与积分计算
public/images/    # Logo 等静态资源
```

## 与主站的关系

- 在 `content/site.json` 填写 `mainSiteUrl`，页头会显示「前往主站 / 赛事报名」链接
- 静态站不支持在线报名、登录、管理后台
- 如需从主站同步数据，可另行编写导出脚本（本仓库默认从空数据起步）
