# Workflow · 工作流程

[中文](#中文) · [English](#english)

## 中文

### 一天的流程

```
前一天晚上                 当天开播前               直播中                 下播后                每周
───────────               ──────────              ──────                ──────               ────
AI: sync 同步排班    →    AI: remind 加提醒   →   工具: 半小时播报  →   工具: 下播总结    →   AI: hours
工具: 明天 → 复制确认      工具: 开播前清单         （满 1h 为 0 提示）    自动记工时            核对工时
你: 手动发给主播            你: 选场次、填开播时间                         工具: 小票
                          AI: moved 按实际开播改提醒
```

### 1. 前一天晚上：同步排班、确认主播

1. 对 AI 说 `sync`。AI 打开排班后台（你自己登录），读取本周和下周你的场次，列出变化，写回工具。
2. 打开工具 →「今天」→「明天」。每位主播一条确认消息，复制后**你自己**发到对应的群。
3. 如果有单人场、你还没进那位主播的群，下面会多一条给运营的拉群消息。

### 2. 当天开播前

1. 对 AI 说 `remind`，AI 在手机日历里加好今天每场的提醒（提前 60 / 30 分钟）。
2. 打开工具「今天」，按「开播前」清单逐项打勾。
3. 点今天的场次，自动跳到「播报」并带出直播间、主播、排班时间。填实际开播时间。

### 3. 直播中：半小时播报

1. 每半小时，把后台看到的**累计 GMV** 填进去。
2. 如果直播间是接着上一位主播播的，工具会用上一场下播时的累计数当基数，自动算出这位主播的 GMV。
3. 选主播状态（绿 / 黄 / 红），点「复制播报」，发到群里。已播时长自动 +0.5h。
4. 满 1 小时 GMV 仍为 0，会出现一条确认消息，问是否继续播。

### 4. 下播后

1. 填下播时间和下播时的累计 GMV，点「复制总结并记工时」。
2. 工具同时：生成总结、记一笔工时、把累计数存为这个直播间下一场的基数。
3. 按「下播后」清单收尾；点「小票」看今天一共播了多久、大约多少钱。

### 5. 每周：核对工时

后台一般会在每周固定时间把排班改成实际时间。之后对 AI 说 `hours`，它会把工具里的记录和后台逐条比对，列出差异，由你决定以哪边为准。

## English

### A day at a glance

```
Evening before             Before going live         During the stream       After the stream       Weekly
──────────────             ─────────────────         ─────────────────       ────────────────       ──────
AI: sync schedule    →     AI: remind           →    Tool: half-hour   →     Tool: summary     →    AI: hours
Tool: Tomorrow → copy      Tool: pre-stream list     updates (warns if       logs hours             check hours
You: send to hosts         You: pick shift, start    0 after 1h)             Tool: receipt
                           AI: moved (follow actual start)
```

### 1. Evening before: sync and confirm hosts

1. Tell the assistant `sync`. It opens the scheduling back office (you sign in yourself), reads your shifts for this week and next, lists what changed and writes the schedule back to the tool.
2. Open the tool → Today → Tomorrow. There's one confirmation per host. Copy it and send it **yourself** in the right group.
3. If there's a solo shift and you're not yet in that host's group, an extra message for the coordinator appears below.

### 2. Before going live

1. Tell the assistant `remind`. It adds reminders for each of today's shifts to your phone calendar (60 and 30 minutes before).
2. Open Today in the tool and tick through the "Before going live" list.
3. Tap a shift. It opens Report with room, host and scheduled time filled in. Enter the actual start time.

### 3. During the stream: half-hour updates

1. Every half hour, enter the **cumulative GMV** shown in the dashboard.
2. If the room carried on from a previous host, the tool uses the total when that host ended as the base and works out this host's GMV.
3. Pick the host's status (green, amber, red), tap Copy update, and post it to the team. Time live goes up by 0.5h.
4. If GMV is still 0 after an hour, a check-in message appears asking whether to continue.

### 4. After the stream

1. Enter the end time and the cumulative GMV at the end, then tap Copy summary and log hours.
2. The tool builds the summary, logs the hours, and saves the total as the base for this room's next stream.
3. Work through the "After the stream" list. Tap Receipt to see today's time and estimated pay.

### 5. Weekly: check hours

The back office usually updates scheduled times to actual times at a set point each week. After that, tell the assistant `hours`. It compares the tool's log with the back office entry by entry and lists the differences. You decide which side is right.
