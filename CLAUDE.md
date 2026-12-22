# coros — personal fork of yihong0618/running_page

Personal running-data site. Data source is COROS, deployed to GitHub Pages.
Treat this as its own project, not a read-only upstream checkout.

## Remotes

- `origin` — `gotorion/coros`, the live repo. This is where pushes go.
- `upstream` — `yihong0618/running_page`, read-only source of fixes.

Upstream is a shared template, so **do not merge it wholesale**: a merge
reverts the fork-specific settings below and drags in upstream's demo data.
Pull individual fixes instead:

```bash
git fetch upstream master
git log --oneline HEAD..upstream/master          # see what is available
git cherry-pick <sha>                            # take one fix
```

`git checkout upstream/master -- <file>` only works when the file has no
local edits — that is not true for `config.yml`, `.github/workflows/*`, or
`src/static/activities.json`.

## Fork-specific settings (re-apply if a merge drops them)

- `run_data_sync.yml`: COROS-only (no `RUN_TYPE` switch), `ATHLETE: gotorion`,
  job-level `permissions: contents: write`, push is
  `git push origin HEAD:master`, and a `Set timezone` step sets
  `Asia/Shanghai` before checkout (the runner is UTC, so late-night runs
  would otherwise land in the wrong day/month bucket). Required secrets:
  `COROS_ACCOUNT`, `COROS_PASSWORD`; `MAPBOX_TOKEN` is injected in
  `gh-pages.yml`.
- `ci.yml`: data-only pushes are ignored, so the daily bot commit does not
  re-run the full lint/test matrix.
- `config.yml`: `avatar` is blank on purpose (empty renders a placeholder);
  `mapbox_token` stays empty here because deployment injects
  `secrets.MAPBOX_TOKEN`, which `src/core/config.ts` prefers.

## Data

`src/static/activities.json` is generated, not hand-written. The sync ends in
`make_activities_file()`, which loads `FIT_OUT/*.fit` into `run_page/data.db`
and rebuilds `src/static/activities.json` from it. Most edits to that file get
lost on the next sync.

Sync locally with:

```bash
uv sync --frozen
uv run --frozen python run_page/coros_sync.py '<account>' '<password>' --only-run
```

Credentials are MD5-hashed inside the script; pass the plain password. Add
`--gpx`/`--tcx` to change format. In Actions they come from the
`COROS_ACCOUNT` / `COROS_PASSWORD` secrets.

## Checks

`uv run --frozen pytest -q test_generator.py test_tui_app.py` for Python;
`pnpm check` then `pnpm lint` before committing frontend changes. Line endings
are CRLF — a patch script that matches on `\n` alone will silently fail.
