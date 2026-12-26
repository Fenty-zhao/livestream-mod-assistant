# Architecture · 技术结构

[中文](#中文) · [English](#english)

## 中文

```
┌──────────────────────────┐        ┌───────────────────────────────┐
│  网页工具 index.html       │        │  AI 助手（Claude + SKILL.md）   │
│  ─ HTML / CSS / JS 单文件  │◀──────▶│  ─ 浏览器：读排班后台（只读）    │
│  ─ localStorage 存数据     │  排班   │  ─ 日历：加 / 改开播提醒         │
│  ─ 中 / 英界面切换          │  JSON  │  ─ 聊天软件：只读群名            │
└──────────────────────────┘        │  ─ 定时任务：定期同步排班         │
                                    └───────────────────────────────┘
```

### 网页工具

- **单个 HTML 文件**：结构、样式、逻辑都在 `index.html` 里，没有依赖，双击就能用，也能放到任何静态托管上。
- **数据保存在本地**：用浏览器的 `localStorage`，键名都以 `lma.` 开头：
  - `cfg`：名单、我是谁、已加入的群、工资规则
  - `sched`：排班数组
  - `worklog`：工时记录
  - `reports`：每场下播总结
  - `session`：当前这一场的输入（刷新不丢）
  - `checks`：每天清单的勾选状态
  - `cum.<日期>.<直播间>`：这个直播间最近一次下播时的累计 GMV，作为下一场基数
- **中英切换**：所有界面文字都在 `I18N` 字典里，`data-i` 属性标记要翻译的元素。
- **工资按分钟算**：每一分钟判断用试用期还是正式时薪、是否周末、是否在晚间 / 深夜时段，再按「叠加」或「取最高」规则合成加成。

### AI 助手

- `agent/SKILL.md` 写清楚每个指令的步骤、数据格式和安全规则，AI 按它执行。
- **浏览器**：读排班后台页面的文字并解析成排班 JSON。登录始终由用户本人完成。
- **日历**：通过手机上的 AI 应用写入系统日历。
- **定时任务**：可以设成每周几次自动执行 `sync`，排班一变就更新。
- **和工具交换数据**：工具部署在支持存储的环境里时，AI 直接写入排班数据，用户不需要复制粘贴任何东西。

## English

```
┌──────────────────────────┐        ┌────────────────────────────────┐
│  Web tool index.html      │        │  AI assistant (Claude + SKILL)  │
│  ─ single HTML/CSS/JS file│◀──────▶│  ─ Browser: read back office    │
│  ─ localStorage           │schedule│  ─ Calendar: add/move reminders │
│  ─ zh / en interface      │  JSON  │  ─ Chat app: group names only   │
└──────────────────────────┘        │  ─ Scheduled task: periodic sync│
                                    └────────────────────────────────┘
```

### Web tool

- **One HTML file.** Markup, styles and logic all live in `index.html` with no dependencies. Open it directly or put it on any static host.
- **Local data.** Everything is in the browser's `localStorage`, under keys prefixed `lma.`:
  - `cfg`: names, who I am, groups I'm in, pay rules
  - `sched`: the schedule array
  - `worklog`: logged hours
  - `reports`: end-of-stream summaries
  - `session`: the current stream's inputs, kept across reloads
  - `checks`: checklist state per day
  - `cum.<date>.<room>`: the room's cumulative GMV at the last end, used as the next stream's base
- **Chinese and English.** All interface text lives in the `I18N` dictionary. Elements to translate carry a `data-i` attribute.
- **Per-minute pay.** For each minute the tool works out the trial or standard rate, whether it's a weekend, and whether it falls in the evening or late-night window, then combines bonuses by adding them or taking the highest.

### AI assistant

- `agent/SKILL.md` sets out each command's steps, the data format and the safety rules. The assistant follows it.
- **Browser.** Reads the back office page text and parses it into schedule JSON. The user always signs in themselves.
- **Calendar.** Writes to the phone's calendar through the AI app on the phone.
- **Scheduled task.** Can run `sync` a few times a week so schedule changes are picked up.
- **Exchanging data with the tool.** When the tool is hosted somewhere with storage, the assistant writes the schedule data directly. The user never has to copy or paste anything.
