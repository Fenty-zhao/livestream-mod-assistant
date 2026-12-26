# Livestream Mod Assistant · 直播场控助手

[中文](#中文) · [English](#english)

![今天 · 明天确认 · 播报 · 小票 / Today · Tomorrow · Report · Receipt](screenshot.png)

**在线演示 / Live demo:** https://fenty-zhao.github.io/livestream-mod-assistant/

---

## 中文

一个给**直播电商场控**（livestream moderator）用的手机网页工具，加上一套让 AI 助手（Claude）接手排班同步、日历提醒、工时核对等重复工作的 **Agent Skill**。

我在一家直播电商公司做场控时，每天要同时处理：每半小时在群里报一次数据、算每位主播的销售额、跟着经常变动的排班走、提前一天给主播发确认消息、核对工时和工资。这个项目就是把这些手工活收进一个页面，再让 AI 助手接管「读排班 → 加提醒 → 核对工时」这条链路。

> 本仓库是**脱敏版本**：直播间、主播、场控全部替换为虚构代号（直播间A、主播B、场控A…），金额和工资规则均为示例值，不包含任何真实公司、品牌、人员或销售数据。

### 功能

| 模块 | 做什么 |
|---|---|
| **今天** | 列出今天我的场次，标出「单人场 / 有搭档」。点一场，显示这位主播今天的前后场和休息时间，并按时间点生成要发给她的提醒（开播前 1 小时、连播前 30 分钟、开播前 15 分钟、提醒准时下播、联系不上时），可勾选「先拍彩排视频」自动加一句；每条都能复制或直接在 WhatsApp 打开。开播前、下播后清单逐项打勾 |
| **明天** | 先列出明天的所有主播（时间、直播间、在不在群、要不要彩排）。上方是「今晚要做的事」：① 先问运营要不要拍彩排视频；② 单人场还没进群的，请运营拉群；③ 逐个发确认。点一位主播，显示她明天的前后场、群状态、「先拍彩排视频」勾选框，以及按连场情况自动生成的确认消息，可复制或直接在 WhatsApp 打开。明天勾的彩排会带到当天的提醒里 |
| **播报** | 选场次自动带出直播间、主播、排班时间；输入后台累计 GMV，自动算「当前 − 上一位主播基数」，生成半小时播报；满 1 小时仍为 0 时提示并生成确认消息 |
| **下播总结** | 一键生成总结（时长、GMV、GMV/h），同时自动记一笔工时，并把累计数存为下一场的基数 |
| **工时 & 工资** | 按周 / 按月统计；工资按分钟计算，支持试用期时薪、周末 / 晚间 / 深夜加成（叠加或取最高）、勾选才生效的打车补贴。**金额默认隐藏**，点右上角「金额已隐藏」才显示，方便截图和演示 |
| **小票** | 一屏看完当天每场的时长、GMV 和预估收入 |
| **设置** | 手动加一场排班（按天分组、直播间分颜色）、管理名单（折叠，可改名 / 删除）、标记已加入的主播群、设置找哪位运营、导出全部数据 |
| **中 / EN** | 界面一键切换中英文 |

### 快速开始

1. 下载 `index.html`，用浏览器打开即可，不需要安装、不需要服务器。
2. 首次打开会加载示例数据，可以直接点一遍体验。
3. 在「设置」里换成自己的名单，用「手动加一场」录排班。接入 AI 助手后，排班由它自动同步，不用手动录；它写入的数据格式见 [`examples/schedule.sample.json`](examples/schedule.sample.json)。

数据只保存在你自己浏览器的 `localStorage` 里，不会上传到任何地方。

**常见问题**
- **勾了「我已在她的群里」「先拍彩排视频」，以后还记得吗？** 记得。所有勾选、名单、排班都保存在这台设备的浏览器里，关掉再打开也在。换手机或清空浏览器数据才会丢，可以先在「设置 → 导出全部数据」备份。
- **主播改名、不合作了怎么办？** 在「设置 → 名单」里直接改名字（已有排班会一起改），或点「删除」。新的人在列表下方输入后点「添加」。
- **找谁问彩排、找谁拉群？** 在「设置 → 我的信息」里分别填，两条消息会自动用对应的称呼。

### 接入 AI 助手（Agent Skill）

[`agent/SKILL.md`](agent/SKILL.md) 是一份给 Claude 用的技能说明。装上之后，可以用几个短指令让 AI 完成：

| 指令 | AI 做什么 |
|---|---|
| `sync` | 用浏览器读取公司排班后台（需要你自己登录），整理成排班 JSON 写回工具 |
| `remind` | 按今天的排班，在手机日历里加开播提醒 |
| `moved` | 读取你在工具里提交的实际开播时间，把后续提醒挪到对应时间 |
| `hours` | 把工具里记的工时和后台记录逐条比对，列出差异 |

另外还可以只读地查看聊天软件（如 WhatsApp 网页版）的**群名列表**，判断你是否已在某位主播的群里。

详细流程见 [`docs/workflow.md`](docs/workflow.md)，技术结构见 [`docs/architecture.md`](docs/architecture.md)。

### ⚠️ 声明

- 接入排班后台、聊天软件、日历等第三方服务前，请先确认**你的雇主和平台允许**这种使用方式，并遵守相应的服务条款与数据保护规定（如 UK GDPR）。
- AI 助手**不会**替你登录、保存密码或代你发送消息；所有需要发出去的内容都只生成草稿，由你本人确认后手动发送。
- 读取聊天软件时只读群名，不读取、不保存聊天内容。
- 工资计算只是估算，一切以工资单为准。
- 本项目与任何直播平台、电商平台或聊天软件均无关联。

### 怎么做出来的

这个工具是我在实际工作中，和 AI 编程助手 **Claude** 一起从零迭代出来的：我负责提需求、做设计决策、每天在真实直播中使用并找问题；代码由 Claude 编写和修改。迭代记录见 [`CHANGELOG.md`](CHANGELOG.md)。

### 许可

[MIT](LICENSE)

---

## English

A mobile web tool for **livestream e-commerce moderators**, plus an **Agent Skill** that lets an AI assistant (Claude) take over the repetitive parts: syncing the shift schedule, setting calendar reminders and checking logged hours.

While working as a moderator at a livestream e-commerce company, my day involved posting sales updates to the team every half hour, working out each host's share of sales, following a schedule that changed constantly, confirming tomorrow's streams with hosts, and checking my hours and pay. This project puts that manual work into one page, and hands the "read schedule → set reminders → check hours" loop to an AI assistant.

> This repository is a **de-identified version**. Rooms, hosts and moderators are fictional codes (Room A, Host B, Mod A…). Amounts and pay rules are sample values. It contains no real company, brand, staff or sales data.

### Features

| Module | What it does |
|---|---|
| **Today** | Lists my shifts today and marks each as solo or paired. Tap one to see the host's previous and next streams and breaks, plus timed messages to send her (1 hour before, 30 minutes before a back-to-back stream, 15 minutes before, end-on-time reminder, can't-reach-you). Tick "rehearsal video" to add a line about it. Each message copies or opens straight in WhatsApp. Checklists for before and after the stream |
| **Tomorrow** | Lists tomorrow's hosts first (time, room, group status, rehearsal). Above them is "To do tonight": ① ask the coordinator about a rehearsal video, ② for solo shifts, ask to be added to any host group you're missing, ③ confirm each host. Tap a host to see her previous stream, group status, a rehearsal tickbox and a confirmation message worded for her schedule, ready to copy or open in WhatsApp. A rehearsal ticked here carries over to the next day's reminders |
| **Report** | Picking a shift fills in room, host and scheduled time. Enter the dashboard's cumulative GMV and it subtracts the previous host's base to give this host's GMV, then builds the half-hour update. Warns and drafts a check-in message if GMV is still 0 after an hour |
| **End-of-stream summary** | One tap builds the summary (duration, GMV, GMV/h), logs the hours, and saves the running total as the next stream's base |
| **Hours & pay** | Weekly and monthly totals. Pay is calculated per minute, with trial and standard rates, weekend, evening and late-night bonuses (added together or highest only), and a taxi allowance that applies only when ticked. **Amounts are hidden by default**; tap the toggle at the top right to show them, so screenshots and demos stay private |
| **Receipt** | One screen showing each stream's duration, GMV and estimated pay for the day |
| **Settings** | Add shifts by hand (grouped by day, colour-coded by room), manage names (collapsible, rename or delete), mark which host group chats I'm in, choose which coordinator to ask, export all data |
| **中 / EN** | Switch the interface between Chinese and English |

### Getting started

1. Download `index.html` and open it in a browser. No install or server needed.
2. The first load fills in demo data so you can click through straight away.
3. Replace the names in Settings and add shifts with Add a shift. With the AI assistant connected it syncs the schedule for you, so there's nothing to type in. The data format it writes is in [`examples/schedule.sample.json`](examples/schedule.sample.json).

Data stays in your own browser's `localStorage` and is never uploaded.

**FAQ**
- **If I tick "I'm in her group chat" or "rehearsal video", is it remembered?** Yes. Ticks, names and the schedule are saved in this device's browser and survive closing the page. They're only lost if you switch devices or clear browser data, so back up with Settings → Export all data.
- **A host changed her name or left?** In Settings → Names, edit the name in place (existing shifts update too) or tap Delete. Add new people in the box under each list.
- **Who do I ask about rehearsals and group chats?** Set each in Settings → About me. The two messages address the right person automatically.

### Connecting the AI assistant (Agent Skill)

[`agent/SKILL.md`](agent/SKILL.md) is a skill file for Claude. Once installed, a few short commands hand work to the assistant:

| Command | What the assistant does |
|---|---|
| `sync` | Reads the company's scheduling back office in the browser (you sign in yourself) and writes the schedule JSON back to the tool |
| `remind` | Adds start-time reminders for today's shifts to your phone calendar |
| `moved` | Reads the actual start times you submitted in the tool and moves later reminders to match |
| `hours` | Compares the hours logged in the tool with the back office records and lists any differences |

It can also look at a chat app's **list of group names** (for example WhatsApp Web), read-only, to tell whether you're already in a host's group.

See [`docs/workflow.md`](docs/workflow.md) for the full workflow and [`docs/architecture.md`](docs/architecture.md) for the technical structure.

### ⚠️ Disclaimer

- Before connecting a scheduling system, chat app, calendar or any other third-party service, make sure **your employer and the platform allow it**, and follow their terms of service and data protection law (such as UK GDPR).
- The assistant **never** signs in for you, stores passwords or sends messages on your behalf. Anything meant to be sent is drafted only, and you send it yourself after checking.
- When it looks at a chat app it reads group names only. It does not read or store message content.
- Pay figures are estimates. Your payslip is final.
- This project is not affiliated with any livestream, e-commerce or messaging platform.

### How it was built

I built this tool from scratch, iterating with the AI coding assistant **Claude** while doing the job. I set the requirements, made the design decisions, and used it in real livestreams every day to find problems. Claude wrote and revised the code. The iteration history is in [`CHANGELOG.md`](CHANGELOG.md).

### License

[MIT](LICENSE)
