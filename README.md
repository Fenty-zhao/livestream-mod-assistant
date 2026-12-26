# Livestream Mod Assistant · 直播场控助手

A small bilingual web tool I designed for my own use while working part-time as a livestream moderator. It turns the repeated parts of a shift into a few taps.

![Today, Report and Hours screens](screenshot.png)

> This is a public demo. Rooms, hosts and moderators are fictional codes, and all sales and pay figures are made up. It contains no company data.

## The problem

Every shift repeated the same admin work: confirming hosts, sending half-hourly updates, writing an end-of-stream summary and keeping track of hours.

## What it does

| Tab | Use |
|---|---|
| Today | Shifts for the day, checklists before and after the stream, and draft confirmation messages for tomorrow's hosts |
| Report | Half-hourly update and end-of-stream summary, ready to copy |
| Hours | Hours logged from each summary, with estimated pay based on rules you can edit |
| Settings | Schedule, names and group chats |

## My role

I defined the requirements, made the design decisions and tested the tool during real streams. The code was written with an AI coding assistant. It was a personal tool, not a company system.

## Try it

Download `index.html` and open it in a browser. There is nothing to install. Data stays in your own browser.

## Schedule format

Shifts can be added by hand, or imported in Settings as a JSON array:

```json
[{"d": "2027-01-15", "r": "A", "s": "14:00", "e": "16:00", "h": "B", "m": "A"}]
```

`d` date, `r` room, `s` start, `e` end, `h` host, `m` moderator.

## AI assistant shortcuts

The four buttons on the Today tab only copy a short word: `sync` (sync the schedule), `remind` (add today's reminders), `moved` (move reminders to the actual start time) and `hours` (check hours). They need your own AI assistant to act on them. That setup is not part of this demo.

---

## 中文说明

这是我做兼职直播场控时，给自己设计的小工具，把每场重复的事变成点几下：确认主播、半小时播报、下播总结、记工时。

- **我的部分：** 定需求、做设计决定、在真实直播中测试。代码由 AI 编程助手协助编写。
- **性质：** 个人工具，不是公司系统。
- **数据：** 公开演示版，人名和直播间都是虚构代号，销售和工资数字都是编的，不含公司数据。
- **使用：** 下载 `index.html`，用浏览器打开即可，数据只存在自己的浏览器里。
