---
name: suno-create
description: Submits Suno song Creates for this lab. Default transport is OpenCLI; switches to playwright-cli attached to logged-in Chrome when the package requires a duration or vocal-gender setting. Use when generating Suno songs, submitting Create, choosing OpenCLI vs browser, or filling the suno.com/create form.
disable-model-invocation: true
---

# Suno Create

日常主路径用 OpenCLI。包里要设**时长**或**人声性别**时，改用 playwright-cli 接到已登录 Chrome。

一次 Create = **10 credits**、一对候选。未获明确授权不要提交；授权一次只点一次。默认不下载（`--sd true`）。不要用 agent-browser 当主路径。

## 选路

| 条件                                                                   | 路径                |
| ---------------------------------------------------------------------- | ------------------- |
| 只要歌词 / Style / Exclude / 标题 / 模型 / Weirdness / Style Influence | OpenCLI             |
| 要设时长或人声性别（任意值，不限 3:35 / Male）                         | playwright-cli      |
| 还要 Audio / Voice / Inspo 等网页独有项                                | playwright-cli      |
| OpenCLI 422 / schema 失败，或 daemon restart 后仍无法 status/generate  | playwright-cli 回退 |

网页滑杆 0–100 = OpenCLI `0–1`（除以 100）。未写模型时用 `chirp-fenix`（v5.5）。数值一律取自当前生成包，不要沿用旧次的 15 / 96 / 3:35。

## OpenCLI

用装了 OpenCLI 扩展的 Chrome。卡住时 `opencli daemon restart`，不要去关 playwright 用的调试 Chrome。

先 `opencli doctor`：Daemon/Extension OK 但 Connectivity 对 `1+1` 超时 → `opencli daemon restart`，不要加长等待硬扛。Create 页上的 Cloudflare Turnstile 和一堆 iframe 也会拖死扩展 exec。

命令加 `--site-session ephemeral`（不要复用已经停在 `/me` 或 Create 的 persistent 标签）。不要把 `OPENCLI_BROWSER_COMMAND_TIMEOUT` 长期留在环境里。

```bash
opencli suno status --site-session ephemeral -f json

opencli suno generate \
  --site-session ephemeral \
  --lyrics "$LYRICS" \
  --tags "$STYLE" \
  --negative-tags "$EXCLUDE" \
  --title "$TITLE" \
  --model chirp-fenix \
  --weirdness "$WEIRDNESS" \
  --style-weight "$STYLE_WEIGHT" \
  --sd true \
  --timeout 90 \
  -f json

opencli suno list --site-session ephemeral -f json
```

`--instrumental` 仅无人声时加。带 `--lyrics` 是网页 Advanced/Custom（自己写词+Style）。不带 `--lyrics`、只写一段描述，是网页 Simple（Suno 自己填词和风格）。OpenCLI 提交不了时长、人声性别、Audio / Voice / Inspo。

`generate --timeout` 会传到 navigate/exec，不是「只等音频」。提交往往几秒内完成；CLI 再去等 clip complete 常报 exit 75。**75 不等于没交**：立刻 `list` 按标题收一对 clip id。禁止同包重交。非 TTY 时 stdout 可能一直空着，用 `script -q /dev/null opencli ...` 才看得到进度。

验证码（`CAPTCHA challenge` / `/api/c/check` required）：停，让用户在网页点一次 Create 解掉。不要连着重试。

## playwright-cli

交互（snapshot / fill / click）跟 **playwright-cli skill**，这里只规定接 Chrome 和填哪些字段。

1. `curl -sS --max-time 2 http://127.0.0.1:9222/json/version` 通了就直接 attach，不要再开一个 Chrome。CDP 用 `http://127.0.0.1:9222`，不要 `localhost`（IPv6 会 ECONNREFUSED）。
2. 不通再启动（日常默认用户目录不能开远程调试）：

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --user-data-dir="$HOME/Library/Application Support/Google/Chrome-AgentDebug" \
  --profile-directory=Default \
  --remote-debugging-port=9222 \
  --remote-allow-origins='*' \
  "https://suno.com/create?wid=default"
```

3. `playwright-cli attach --cdp=http://127.0.0.1:9222` → 选中 `suno.com/create` 的 tab。会话指定了 `&run=` 时只选 URL 含该 `run=` 的页。不要新开无账号窗口。
4. Advanced + 包里的模型。填 Lyrics、Styles、Exclude、Title；时长用 Custom + 包里的 `m:ss`；人声性别用包里的 Male/Female。Weirdness / Style Influence 按包。确认后点一次 Create song。
5. 书签/翻译 overlay 会挡点击：先关掉，或用 role/文本定位。

9222 仍连不上：先 `Cmd+Q` 退出日常 Chrome，再用上面的 `Chrome-AgentDebug` 启动。
