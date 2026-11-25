# AGENTS.md — L-MOD Vault（公开仓）

给人和 AI 编码助手（Claude Code、Codex 等）看的贡献约定。`CLAUDE.md` 只是指向这里。

## 这个仓库是什么

单机游戏资料站：控制台指令、精选 Mod、修改器链接、每天一次的 Steam「补丁雷达」，8 种界面语言。

- 主站：Cloudflare Pages（静态页 + `functions/` 下的 Pages Functions + D1 + KV）。
- 镜像：GitHub Pages，只有静态页，没有接口（页面会去主站取数据，取不到就用 `data.js` 快照兜底）。
- **站长后台不在本仓库**，单独维护；它和本站共用同一个 D1 / KV。本仓库没有任何后台接口或页面，
  `/admin`、`/api/v1/admin/*` 在本站一律 404（见 `functions/admin/`、`functions/api/v1/[[path]].js`）。

## 目录

| 路径 | 内容 |
|---|---|
| `public/` | 静态站点。`index.html` 主站、`radar.html` 雷达页、`data.js` 游戏数据快照 + 词条、`radar_status.json`、`trainers.json` |
| `functions/` | 公开接口 `/api/v1/*`、下载 `/dl/*` |
| `database/` | D1 表结构和迁移 `migration_vN_*.sql` |
| `scripts/` | 雷达巡检、修改器清单同步、快照导出、i18n、构建与门禁 |
| `scripts/tests/` | `catalog/`（node）、`db/`、`radar/`（python） |
| `docs/` | 开发文档，从 `README.md` 的表格进 |
| `.github/workflows/` | GitHub Pages 部署 + 两个每日机器人 |

## 本地跑起来

```bash
# 只看静态页
cd public && python3 -m http.server 8791 --bind 127.0.0.1
# 带接口和本地 D1（先按 docs/DATABASE_GUIDE.md 第六节建本地库）
npx --yes wrangler@4.154.0 pages dev public --port 8788
```

本仓库不需要任何密钥。不要提交 `.dev.vars`、`.env`、数据库导出（`.gitignore` 已经挡了）。

## 门禁（提交前全跑，必须全绿）

```bash
python3 scripts/verify_i18n_dual_pages.py
python3 scripts/build_prod.py          # 会重写 public/_headers、_redirects、radar/index.html
python3 scripts/verify_deployment.py
node --test scripts/tests/catalog/     # Node 22.13+（node:sqlite）
python3 -m unittest discover -s scripts/tests/db
python3 -m unittest discover -s scripts/tests/radar
```

## 规矩

- **游戏数据的真源是 D1**（`games.raw_json`），`public/data.js` 只是导出的快照。不要手改 `data.js` 的游戏段；
  它由 `scripts/export_d1_snapshot.py` 导出，雷达和修改器字段由两个机器人每天写。
- **界面词条**改 `scripts/build_i18n_matrix.py` 再运行它（同时更新 `src/i18n/translations.json` 和 `data.js` 的词条段），8 种语言都要有。
- `public/_headers`、`public/_redirects`、`public/radar/index.html` 由 `scripts/build_prod.py` 生成，改模板不改产物。
- **迁移只加不删**：新文件 `database/migration_vN_*.sql`，只 `ADD COLUMN` / `CREATE TABLE IF NOT EXISTS` / `INSERT OR IGNORE`。
  已经执行过的迁移文件不要改。线上先迁移再发代码。
- **不删 games 行**：要下架就隐藏（`is_hidden`）。`user_favorites` 等表对 games 是 `ON DELETE CASCADE`，删行会连带删掉用户数据。
  `scripts/tests/catalog/` 里有一条测试专门拦这个。
- **文案不写绝对化说法**：「实测 / 亲测 / 100% / 零风险 / 防封 / 完美兼容」等会被 `validateGameDoc` 拦下。
  资料没有逐条实测，用之前要提醒备份存档；带反作弊的联机游戏标「不支持」，不教任何绕过方法。
- **修改器只链接风灵月影官网原版**，不抓取、不转存它的下载目录（`robots.txt` 禁止）。
- 这三个模块站长后台也在引用：`functions/api/v1/catalog/_game_doc.js`、`functions/api/v1/trainers/_store.js`、
  `functions/api/_radar_status.js`。改它们的导出名、参数或返回形状时，在 PR 里写清楚。
- `main` 每天会被两个机器人推（UTC 02:00 雷达、UTC 03:00 修改器清单），开分支前先拉最新。
- 一个 PR 压成一个提交。不要在提交、代码、文档里写真名、个人邮箱或本机路径。

## 部署

- GitHub Pages：推 `main` 自动部署。
- Cloudflare Pages：站长手动发（`scripts/deploy_cloudflare.sh`，只发已经在 `origin/main` 的提交）。贡献者不需要也不应该发版。
