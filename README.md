# dsh-plugin-arixo-theme

Arixo 配色 + 内容宽度调节，给 DeepSeek Harness 用。

- **浅色** — Solarized Light 纸底（页面 `#EEE8D5`，ink `#B34213`）
- **深色** — Gruvbox Material 暖灰（页面 `#141617`，accent `#E78A4E`）

两套配色都通过 `ctx.theme.overrideTokens()` 以 `{ light, dark }` 成对下发，所以 DSH 自带的
「浅色 / 深色 / 跟随系统」开关照常工作，切到哪边都是 arixo 的调子。

## 装了之后有什么

| 能力 | 落点 | 说明 |
| --- | --- | --- |
| 配色 | `theme.overrideTokens` | `--dsw-alias-*`（146 角色 token）+ `--dsw-static-*`（82 原始色阶）全量替换 |
| 阴影 | `<style data-arixo-theme>` | `--dsw-elevation-*` 声明在 `body, body *` 上，token override 够不到，改用同名选择器 + `!important` 重声明 |
| 图表色 | `<style data-arixo-theme>` | `dsh-context` 是预编译 Tailwind v4 bundle，自带 `:root{--color-*-500: oklch(...)}`，在 body 级覆盖成一圈暖色 ramp |
| 内容宽度 | 设置 → 通用 → 内容宽度 | 默认 / 宽（+20%）/ 更宽（+40%），写 `localStorage['dsh.arixo.contentWidth']` |

## 安装

DSH 支持直接从 GitHub 装，不需要 npm 发布：

```bash
# 跟随 main 最新提交
dsh plugin --profile desktop add github:kidbird/dsh-plugin-arixo-theme

# 或钉住某个 tag（推荐，可复现）
dsh plugin --profile desktop add github:kidbird/dsh-plugin-arixo-theme#v1.1.0

# 或钉住某个 commit（最稳）
dsh plugin --profile desktop add github:kidbird/dsh-plugin-arixo-theme#<40位sha>
```

装完重启 DSH。之后在 **设置 → 通用 → 外观** 里选「深色」（Gruvbox Material）或「浅色」
（Solarized Light），**设置 → 通用 → 内容宽度** 里选宽度档位。

升级：把 spec 换成新 tag 再 `add` 一次即可，pnpm 会重新解析。

### 这个包不需要构建

`client.js` 是预构建产物，`package.json` 里没有 `scripts`。所以 git 安装不会触发 pnpm 的
「git-hosted package needs to execute build scripts」拦截，也不需要 `allowBuilds` 授权。
如果你 fork 后加了构建步骤，安装端会报 `ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED`，那时需要在
profile 的 `pnpm-workspace.yaml` 里加 `allowBuilds`。

### 从本地 tarball 装（离线）

```bash
dsh plugin --profile desktop add /绝对路径/dsh-plugin-arixo-theme-1.1.0.tgz
```

注意 `file:` 形式会把**绝对路径**记进 profile 的 `package.json`，那个 tgz 之后不能删或改名，
否则 `pnpm install` 会报 `ERR_PNPM_TARBALL_READ_LOCAL_TARBALL`。所以长期用建议走 GitHub。


## 内容宽度怎么生效的

官方宽度轴在 `ConversationRoot.module.css`：

```css
--dsh-chat-content-width: var(--dsh-chat-user-width,
  clamp(680px, var(--dsh-conversation-column-width) * 0.64, 920px));
```

`920px` 是硬上限，窗口再宽内容也不超过它，所以两侧留白明显。插件不改官方代码，只在
`html[data-arixo-width]` 下重写这条变量：

```css
--dsh-chat-content-width: var(--dsh-chat-user-width,
  min(max(680px, calc(var(--dsh-conversation-column-width) - 176px)),
      clamp(680px, calc(var(--dsh-conversation-column-width) * 0.64), 920px) * var(--arixo-width-scale)));
```

- `var(--dsh-chat-user-width, …)` 留在最外层：拖拽手柄的偏好仍然优先，拖过就以拖的为准
- `min(…, 列宽 - 176px)` 是安全阀，内容不会贴到两侧边缘
- `--arixo-width-scale` 由 `data-arixo-width` 给值：`wide` = 1.2，`wider` = 1.4
- 默认档不写这个属性，公式完全不介入，等于官方原样

实测（1600×1000 视口，列宽 1320px）：默认 877px → 宽 1046px（+19.3%）→ 更宽 1226px。
2560 宽窗口：952px → 1136px → 1320px。

## 安装

```bash
ln -s /Users/xuyan/Documents/dsh-plugin-arixo-theme \
      ~/.dsh/profiles/desktop/node_modules/dsh-plugin-arixo-theme
```

`cordis.patch.yml` 会把自己 insert 进 profile；改 `client.js` 后刷新页面生效。

## 文件

```
client.js        客户端全部逻辑（配色表、阴影、图表色、宽度行）
index.js         host 半部，空实现
locale/*.json    插件详情页文案
icon.svg         插件图标
cordis.patch.yml 自注册补丁
.work/           从官方 bundle 抽出来的原始 token 表，改色时的参照
```
