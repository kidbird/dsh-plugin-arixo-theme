# dsh-plugin-arixo-theme

Arixo 配色 + 内容宽度调节，给 DeepSeek Harness 用。

TypeScript 源码在 `src/`，用 esbuild 打成单文件 `client.js`（已提交，安装端不需要构建）。

- **浅色** — Solarized Light 纸底（页面 `#EEE8D5`，ink `#B34213`）
- **深色** — Gruvbox Material 暖灰（页面 `#141617`，accent `#E78A4E`）

两套配色都通过 `ctx.theme.overrideTokens()` 以 `{ light, dark }` 成对下发，所以 DSH 自带的
「浅色 / 深色 / 跟随系统」开关照常工作，切到哪边都是 arixo 的调子。

## 装了之后有什么

| 能力 | 落点 | 说明 |
| --- | --- | --- |
| 配色 | `theme.overrideTokens` | `--dsw-alias-*`（146 角色 token）+ `--dsw-static-*`（82 原始色阶）+ `--dsw-specific-*` / `--shiki-*` / `--color-*-500` 等，共 286 条 |
| 阴影 | `<style data-arixo-theme>` | `--dsw-elevation-*` 声明在 `body, body *` 上，token override 够不到，改用同名选择器 + `!important` 重声明 |
| 图表色 | `<style data-arixo-theme>` | `dsh-context` 是预编译 Tailwind v4 bundle，自带 `:root{--color-*-500: oklch(...)}`，在 body 级覆盖成一圈暖色 ramp |
| 内容宽度 | 设置 → 通用 → 内容宽度 | 默认 / 宽（+20%）/ 更宽（+40%），写 `localStorage['dsh.arixo.contentWidth']` |

## 安装

DSH 支持直接从 GitHub 装，不需要 npm 发布：

```bash
# 跟随 main 最新提交
dsh plugin --profile desktop add github:kidbird/dsh-plugin-arixo-theme

# 或钉住某个 tag（推荐，可复现）
dsh plugin --profile desktop add github:kidbird/dsh-plugin-arixo-theme#v2.0.0

# 或钉住某个 commit（最稳）
dsh plugin --profile desktop add github:kidbird/dsh-plugin-arixo-theme#<40位sha>
```

装完重启 DSH。之后在 **设置 → 通用 → 外观** 里选「深色」（Gruvbox Material）或「浅色」
（Solarized Light），**设置 → 通用 → 内容宽度** 里选宽度档位。

升级：把 spec 换成新 tag 再 `add` 一次即可，pnpm 会重新解析。

### 安装端不跑构建

`client.js` 是提交进仓库的预构建产物。`package.json` 里只有 `build`，**没有 `prepare`** ——
pnpm 对 git 依赖只会自动执行 `prepare`，所以安装时不会被「git-hosted package needs to
execute build scripts」拦下来，也不需要 `allowBuilds` 授权。

⚠️ 改动 `src/` 之后**必须重新 `npm run build` 并把 `client.js` 一起提交**，否则安装端跑的还是旧产物。
`scripts/build.mjs` 会在产物上做不变量断言（loader 注册、react/primitives 的 require 还在、
调色板与宽度轴都在），产物不对会直接失败而不是静默发布。

### 指向本地 clone（改代码即时生效）

想改主题边改边看，就让 profile 指向一份本地 clone：

```bash
git clone https://github.com/kidbird/dsh-plugin-arixo-theme.git ~/code/dsh-plugin-arixo-theme
dsh plugin --profile desktop add link:$HOME/code/dsh-plugin-arixo-theme
```

`link:` 装出来是符号链接，改 `client.js` 后 DSH 的 client HMR 会在 500ms 内轮询到
mtime/size 变化，向 `/plugins/events` 推一帧 `rebuilt`，浏览器端自动重载该插件，
**不用重启、不用刷新页面**。

⚠️ 一个坑：DSH 进程**启动时**就把符号链接解析成 realpath 并缓存在内存里。所以
`add link:...` 换成新路径后，必须**重启一次 DSH**（或在 插件管理 里把该插件关掉再打开，
这会触发重新 `resolveSync`）才真正切过去。此后改代码即可热更新。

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
`html[data-arixo-width]` 下按档位重写这条变量：

```css
html[data-arixo-width='wide']  { --arixo-width-gutter: 110px; --arixo-width-ceiling: 1280px; }
html[data-arixo-width='wider'] { --arixo-width-gutter:  60px; --arixo-width-ceiling: 1500px; }

html[data-arixo-width] [data-conversation-content] {
  --dsh-chat-content-width: var(--dsh-chat-user-width,
    min(var(--arixo-width-ceiling),
        max(680px, calc(var(--dsh-conversation-column-width) - 2 * var(--arixo-width-gutter)))));
}
```

两个旋钮分工明确：

- **`--arixo-width-gutter`** —— 两侧留白。窄窗口下先被它卡住（列宽 − 2×留白），窗口越窄收得越明显。
- **`--arixo-width-ceiling`** —— 绝对上限。宽窗口下列宽 − 留白已经很大，由它封顶。

档位取值：

| 档位 | 两侧留白 | 上限 | `localStorage` 值 |
| --- | --- | --- | --- |
| 默认 | 160px | 1080px | `default` |
| 宽 | 110px | 1280px | `wide` |
| 更宽 | 60px | 1500px | `wider` |

- `var(--dsh-chat-user-width, …)` 留在最外层：拖拽手柄的偏好仍然优先，拖过就以拖的为准
- 默认档**不写** `data-arixo-width` 属性，规则完全不介入，等于官方原样
- 侧栏内嵌的 Conversation 单独一条规则钉回 920px，否则会跟着主区一起变宽

## 开发

```bash
npm install          # esbuild + typescript，仅构建用，不进运行时
npm run typecheck    # tsc --noEmit
npm run build        # src/ → client.js（含产物不变量断言）
npm run verify       # typecheck + build
```

源码分工：

```
src/palette.ts       L / D 两套角色色板 + t(light, dark) 打包成 TokenPair
src/tokens.ts        --dsw-alias-* 与 hard-coded 那部分（focus ring / 阴影 / shiki / vibrancy）
src/ramp.ts          --dsw-static-* 原始色阶（family → step）
src/chart.ts         --color-*-500 图表色
src/css.ts           阴影与宽度两段 <style> 文本
src/theme-tokens.ts  buildTokens()：三层合成最终 override 表
src/width.ts         宽度档位持久化 + <html> 属性
src/settings-row.ts  设置页那一行（Menu 选择器）
src/client.ts        入口：注册 ModuleLoader、装 effect、注入 slot
```

## 文件

```
src/              TypeScript 源码
scripts/build.mjs esbuild 打包 + 产物断言
client.js         构建产物（已提交，安装端直接用）
index.js          host 半部，空实现
locale/*.json     插件详情页文案
icon.svg          插件图标
cordis.patch.yml  自注册补丁
```
