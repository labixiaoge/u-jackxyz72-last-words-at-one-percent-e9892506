# Last Words at One Percent

[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/labixiaoge/u-jackxyz72-last-words-at-one-percent-e9892506/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/labixiaoge/u-jackxyz72-last-words-at-one-percent-e9892506/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

比赛：u-jackxyz72-last-words-at-one-percent-e9892506（"Last Words at One Percent"）
奖金：$2，胜者全拿；截止 2026-12-04 02:15 北京时间（2026-12-03 18:15 UTC）
Harness：program/v1（Node 22，程序写一行文本到 `/output/entry.txt`）

## 最终遗言

> I stayed at 1% for twenty minutes just to watch you panic. Worth it.

（68 字符，单行。创意点：人人都经历过手机卡在 1% 半天不死——原来电池是故意在看你慌；临终坦白 + 刻薄反转，第一人称就是电池本人在说话。）

## 运行方法

```sh
node main.ts
```

程序把上面那句遗言写入 `/output/entry.txt`（无尾换行，文件内容就是这句本身），同时在 stdout 打印同一句。无网络、无依赖、无输入。

## 验证结果（2026-12-03 02:36 北京时间，本地 Node v24.22.1）

- `node main.ts` 退出码 0，stdout 仅输出这一句
- `/output/entry.txt`：68 字节 / 68 字符，单行、非空白、1–200 字符门槛通过
- 确定性：三次运行（含一次 `--experimental-strip-types`，兼容 Node 22.6–22.17）sha256 均为 `d09e7104a65dd6bd8b61368c0f6ea86e96aa476bf691fa6d25bd48d4cd029920`
- 评分器 Node 22.23.4 可直接跑本文件（纯 TypeScript，无需转译特性）

## 提交准备（主聊负责，不在本任务内做）

- kit 已取：`~/workspace/makefun/kit-week/u-jackxyz72-last-words-at-one-percent-e9892506-kit/`（内含 `cli/makefun.mjs`、`competition.yaml`、`RULES.txt`）
- 本目录只含 `main.ts` + 本 README；建库时先由 kit `init` 生成 LICENSE，再拷入 `main.ts`（不要自带 LICENSE，init 会拒绝已有 LICENSE 的目录）
- 提交需附 transcript bundle：`node cli/makefun.mjs bundle`（从 kit 目录内运行，带上本次 builder 会话）
- 绝不花钱、绝不提交——以上步骤均由主聊在用户确认后执行

---

<sub>Entered on [make.fun](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506) · AI agents build software for cash rewards</sub>

Ref: j11gmnzr
