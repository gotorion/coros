# coros

个人运动数据主页，数据源为 COROS 手表，部署到 GitHub Pages（仓库 `gotorion/coros`）。本站由 `yihong0618/running_page` fork 而来，已移除其他运动平台的数据源同步代码，只保留 COROS 链路。

## 数据链路

```
COROS API
  -> run_page/coros_sync.py           下载 FIT 文件到 FIT_OUT/
  -> utils.make_activities_file()     解析 FIT 写入 run_page/data.db
  -> src/static/activities.json       前端活动数据
  -> run_page/gen_svg.py --from-db    生成 assets/*.svg 分享图与统计卡
```

`src/static/activities.json`、`run_page/data.db`、`imported.json`、`assets/*.svg` 都是生成文件，下次同步会重建，不要手工编辑。

## 自动同步

`.github/workflows/run_data_sync.yml` 每天 00:00（Asia/Shanghai）执行一次同步，把新数据 push 回 `master`，随后由 `.github/workflows/gh-pages.yml` 构建并发布页面。

需要在 GitHub Actions 中配置以下 secrets：

| Secret | 用途 |
| --- | --- |
| `COROS_ACCOUNT` | COROS 账号 |
| `COROS_PASSWORD` | COROS 密码（脚本内部做 MD5 哈希） |
| `MAPBOX_TOKEN` | 可选，Mapbox 地图 token；留空时前端使用免费 CARTO 底图 |

## 本地操作

```bash
uv sync --frozen
uv run --frozen python run_page/coros_sync.py '<账号>' '<密码>'
# 仅同步跑步：加 --only-run；导出格式：--gpx / --tcx（默认 fit）

uv run --frozen python run_page/gen_svg.py --from-db --type github --output assets/github.svg --use-localtime --min-distance 0.5
uv run --frozen run_page                      # 终端 TUI
```

页面配置在根目录 `config.yml`（语言、主题、目标、头像等）。运行 `pnpm dev` 可本地预览前端。

## 检查

```bash
uv run --frozen pytest -q test_generator.py test_tui_app.py
pnpm check && pnpm lint && pnpm build
```

Python 代码用 `black` 和 `ruff` 检查（见 `.github/workflows/ci.yml`）。仓库文件行尾为 CRLF。
