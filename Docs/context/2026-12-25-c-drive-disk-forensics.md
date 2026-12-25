# Conversation Context — C: Drive Disk Forensics + VideoTimeline Status (25 Dec 2026)

> **Read-only disk investigation; no user data deleted.** Latest request: C: keeps filling up; find what consumes it, what role Portfolio 2026 plays, and quantify the project's footprint / share of C:. Earlier in this same session, the Skills Video Editing `VideoTimeline` artifact was built (uncommitted; QA suites, docs/skills sync and this context file were still pending) — status recorded at the end so it is not lost.

## 1. Objective

- Diagnose why `C:` repeatedly fills to ~2 GB free on the Windows machine even though no external files are downloaded.
- Identify the actual growth sources, quantify whether the portfolio project is responsible, and report project size / percentage of C:.
- Recommend safe cleanup steps; delete nothing without owner confirmation.
- Preserve uncommitted VideoTimeline work status from the earlier part of the session.

## 2. Request chronology (this segment)

1. Owner asked: C: drive keeps filling up; find out what's using it, whether the portfolio project is the cause, how much storage / % of C: the project consumes.
2. Ran read-only PowerShell scans (temp scripts `C:/Users/dsolutionp/AppData/Local/Temp/opencode/disk-scan*.ps1`): C: volume free/used, top-level `C:\` directory sizes (robocopy `/L`), user-profile and AppData breakdowns, project repo subfolder sizes, OpenCode storage/snapshot breakdown, Chrome profile breakdown, recent-file scan.
3. Found smoking gun in OpenCode data + logs: two huge shadow-git snapshots created against working directory `C:/Users/Dsolutionp` (the whole user profile) and errors at the exact capture window: `fatal: unable to write loose object file: No space left on device`.
4. Reported findings/recommendations to owner; cleanup left pending confirmation.
5. Wrote this context handoff + README row.

## 3. Findings (measured 25 Dec 2026, ~12:30–13:10 local)

### C: drive state

- Total 118.67 GB; **used ~116.5–116.64 GB; free 2.03 GB (~1.7%)** (free was 2.34 GB at start of scan, 2.03 GB by 13:07 local).
- Other drives mostly free: `G:` 27.2 GB used / 146.5 GB total / **119.3 GB free**; `F:` 119.3 GB used / 151.6 GB total / 32.3 GB free.

### C:\ top-level

| Path | Size |
| --- | ---: |
| `C:\Users` | 47.63 GB |
| `C:\Windows` | 24.65 GB |
| `C:\Program Files` | 20.39 GB |
| `C:\Program Files (x86)` | 10.81 GB |
| `C:\ProgramData` | 3.00 GB |
| `C:\pagefile.sys` | 4.88 GB |
| `C:\hiberfil.sys` | 3.16 GB |

Windows-managed inside the above: `C:\Windows\WinSxS` 9.34 GB, `C:\Windows\Installer` 4.35 GB.

### User profile / AppData highlights (`C:\Users\Dsolutionp`)

- `AppData` ~30.1 GB total (Local ~17–18 GB, Roaming ~12.4 GB).
- `AppData\Local` largest: `Google` **5,544 MB** (Chrome User Data: Profile 6 1,188 MB, Default 987 MB, Profile 12 654 MB, Profile 7 542 MB, Profile 2 494 MB, `component_crx_cache` 388 MB), `ms-playwright` **1,717 MB**, `Microsoft` 1,642 MB, `Programs` 1,603 MB, `uv` **1,408 MB** (cache), `npm-cache` **1,100 MB**, `Packages` 880 MB, `Adobe` 621 MB, `PowerToys` 571 MB, `pnpm-cache` ~522–936 MB (tooling discrepancy), `pnpm` 428 MB, `Opera Software` 349 MB, `Package Cache` 234 MB, `@hilodesktop-updater` 191 MB, `agy` 186 MB, `MisterHorse` 171 MB, `PC Manager Store` 146 MB.
- `AppData\Roaming` largest: `.minecraft` **3,521 MB**, `Code` **2,631 MB**, `Opera Software` **2,231 MB**, `Adobe` 1,770 MB, `npm` 791 MB, `Tencent` 464 MB, `.tlauncher` 395 MB, `Blender Foundation` 371 MB, `Microsoft` 93 MB.
- Other profile items: `.local` **7,678 MB** (OpenCode, below), `.vscode` **3,601 MB**, `Documents` 694 MB, `.codex` 570 MB, `OneDrive` 372 MB, `.cache` 365 MB (`.cache\opencode` 275 MB), `.gemini` 321 MB (mostly `bin/agy.exe` 320 MB), `.thumbnails` 177 MB, `blenderkit_data` 150 MB, `.hub-global` 132 MB, `.lingma` 116 MB, `Downloads` 12.8 MB, `Desktop` ~0 MB. Stray `C:\Users\Dsolutionp\.git` is an empty repo (19 files, ~0 MB, created May 2026).

### OpenCode storage — the main growth engine (`C:\Users\Dsolutionp\.local\share\opencode`, 7,678 MB)

| Item | Size | Notes |
| --- | ---: | --- |
| `snapshot\1eafdff85110c358a4bebccda4a8a9f54d5ae4a2` | **3,533.5 MB** (156,245 files) | Shadow-git snapshot with `worktree = C:/Users/Dsolutionp` (entire home profile!); all objects written **25 Dec 00:06:49–00:56:23 local**. |
| `snapshot\global` | **3,197.3 MB** (131,976 files) | Same shadow-git repo hash `7abb6e5e…`, also `worktree = C:/Users/Dsolutionp`; written 17 Oct 2026 02:13. |
| `snapshot\50ceec6313a53963f5360185447628955a4c52a5` | 99.6 MB (incl. 88.5 MB pack) | Current portfolio project workspace snapshot; alternates to project `.git/objects`; updated 25 Dec 12:38. Normal size. |
| Other snapshot dirs | ~36 MB total | Small. |
| `opencode.db` + `-wal` + `-shm` | **776.5 MB + 13.3 MB** | Active SQLite session DB; growing with sessions/tool output. |
| `log\opencode.log` | 16.5 MB (recent 7d: 16.5 MB) | Active today. |
| `shell` | 3.8 MB | Per-session shell output dirs, tiny. |

- **Evidence in `opencode.log`:** `2026-12-24T19:46:40.969Z` through `19:56:23.718Z` (local 00:46–00:56 on 25 Dec) repeated warnings: `failed to capture snapshot` → `Git.OperationError: fatal: unable to write loose object file: No space left on device`. This matches the 3.53 GB home-directory snapshot write window and shows the snapshot process itself exhausted C:.
- **Cause:** OpenCode was launched with the home directory (`C:\Users\Dsolutionp`) as its working directory/workspace. Its snapshot feature then created a shadow git repo for the whole profile (including AppData/Chrome/.vscode/etc.), writing hundreds of thousands of loose objects and consuming multi-GB twice (Oct 17 and Dec 25). Fix: always launch OpenCode from inside the actual project folder, never from `C:\Users\Dsolutionp`.

### Portfolio 2026 project footprint

- Repo root is on **G:** (`G:\01_SAYLANI\Abdul-Moiz-WMA-2025-26\My-Projects\Portfolio-2026-main`), so it consumes **0 bytes directly on C:**.
- Repo total: **886.35 MB** = **0.73 % of C: total capacity** / **0.76 % of C: used** (if it were on C:).
  - `Client\node_modules` 648.88 MB
  - `Client\.next` 97.76 MB
  - `.git` 89.31 MB
  - `Docs` 21.27 MB
  - `Client\public` 7.97 MB
  - `Client\src` 0.21 MB
  - `.agents` 0.52 MB
- C:-side tooling directly used for this project:
  - `ms-playwright` 1,716.8 MB (Playwright browsers for QA)
  - `npm-cache` 1,100.1 MB (global npm cache; shared across all npm projects)
  - Project OpenCode snapshot 99.6 MB
  - **≈ 2.9 GB (2.85 GiB) total ≈ 2.4 % of C: capacity / 2.4 % of C: used.** (npm cache is not project-exclusive; Playwright is reinstallable.)
- If hypothetically adding the repo itself, ≈ 3.7 GiB ≈ 3.1 % of C:.
- All of `.local\share\opencode` is 7,678 MB ≈ 7.5 GiB ≈ 6.3 % of C: capacity, but 6,731 MB (6.57 GiB) of that is the accidental home-directory snapshots, not the portfolio; the 0.76 GiB session DB/log is shared across all sessions/projects.

### Conclusion

- The project is **not** what fills C:. Its build artifacts and `node_modules` are on G:, and its C:-side tooling share is under 3 %.
- The repeated fill-up is driven primarily by **OpenCode home-directory snapshots (6.73 GB, 3.53 GB of it written in a 50-minute window at midnight while C: hit zero bytes free)**, plus a 0.78 GB OpenCode session DB, general caches (npm/pnpm/uv/Playwright ~4.7 GB), Chrome profiles (~5.5 GB), and pre-existing Windows/app data.

## 4. Decisions and recommendations

- **No deletions performed** — read-only diagnosis; only temp scan scripts were created (outside repo). Cleanup awaits owner confirmation.
- Safe immediate cleanup candidates (pending confirmation):
  1. Close all OpenCode instances first, then remove the two home-workspace snapshots: `...\snapshot\1eafdff85110c358a4bebccda4a8a9f54d5ae4a2` (3.53 GB) and `...\snapshot\global` (3.20 GB) → **~6.73 GB freed**. Keep the project snapshot `50ceec…`. Future sessions should start OpenCode from the project directory.
  2. `npm cache clean --force` → up to ~1.1 GB; `uv cache clean` (~1.4 GB); pnpm store prune (~0.5–0.9 GB). All re-downloadable.
  3. Optional `npx playwright uninstall --all` → ~1.7 GB if QA browsers are not needed for now (re-downloadable).
  4. `opencode.db` is 776 MB; do not delete while OpenCode runs. Only prune/remove if session history is expendable (project code is unaffected).
  5. System-level: Disk Cleanup / DISM component cleanup for WinSxS (admin), `powercfg /h off` if hibernate unused (3.16 GB hiberfil), review Chrome extra profiles and Roaming `Code`/Opera/Minecraft/Adobe folders only with user consent.
  6. To reduce future C: pressure, consider pointing npm/uv/pnpm/Playwright caches or `PLAYWRIGHT_BROWSERS_PATH` to G:.
- Do not delete the stray empty `C:\Users\Dsolutionp\.git` blindly; it is ~0 MB and not a growth source.

## 5. Verification commands / results

- PowerShell (read-only): `Get-PSDrive C`; robocopy `/L /S /NJH /BYTES /NC /NDL /XJ /NP` folder sizing; recent-file modified scans; `git --git-dir=<snapshot> count-objects -vH`, `config` worktree read; `Select-String opencode.log 'snapshot'`; `Get-ChildItem` breakdowns.
- C: free observed: 2.34 GB (~12:30) → 2.20 GB (~13:00) → 2.03 GB (~13:07 local).
- No `npm run lint` / `build` in this segment (no repo code changes in this segment).
- Temp helper scripts (outside repo): `C:/Users/dsolutionp/AppData/Local/Temp/opencode/disk-scan.ps1`, `disk-scan2.ps1`, `disk-scan3.ps1`, `disk-scan4.ps1`.

## 6. Earlier session work still in the tree (unchanged, uncommitted)

- `Client/src/components/artifacts/VideoTimeline.tsx` + `VideoTimeline.module.css` (new, untracked): code-built monochrome Video Editing timeline (ruler, markers, V1/V2/V3/A1 tracks, thumbnails, deterministic SVG waveforms, playhead + timecode, trim/split/align GSAP scrubbed timeline, reduced-motion/no-JS static). `Skills.tsx` renders it for `video-editing` and `video-editing` was removed from `plates`. `npm run lint` / `npm run build` passed previously.
- Remaining for VideoTimeline: write/run static + dynamic QA suites and regressions, finish visual review of captured screenshots, sync docs/skills (`AGENTS.md`, `Docs/project/*.md`, `.agents/skills/*/SKILL.md`) and add VideoTimeline context entry; production server state should be verified on port 3000 before next Playwright run.
- Existing uncommitted work from 24 Dec (solid button hover, Skills isolation, `DesignSpecimen` monochrome, docs) remains uncommitted.

## 7. Files changed in this segment

- `Docs/context/2026-12-25-c-drive-disk-forensics.md` (new)
- `Docs/context/README.md` (index row appended)
- No project source/assets changed; no deletions performed.

## 8. Next steps

1. Get owner confirmation for cleanup; then remove the two home-workspace snapshots (~6.7 GB) with OpenCode closed, optionally clean npm/uv caches, and re-check C: free.
2. Enforce workflow: start OpenCode inside the project directory, never `C:\Users\Dsolutionp`.
3. Resume VideoTimeline QA/docs/context tasks listed in section 6.
