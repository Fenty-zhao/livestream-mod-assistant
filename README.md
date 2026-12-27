# Livestream Mod Assistant · 直播场控助手

[![English](https://img.shields.io/badge/English-1D1D1F?style=for-the-badge)](README.md) [![中文](https://img.shields.io/badge/%E4%B8%AD%E6%96%87-E3E2E0?style=for-the-badge)](README.zh-CN.md) [![Live demo](https://img.shields.io/badge/Live_demo-Open-25D366?style=for-the-badge)](https://fenty-zhao.github.io/livestream-mod-assistant/)

![今天 · 明天确认 · 播报 · 小票 / Today · Tomorrow · Report · Receipt](screenshot.png)

---

A mobile web tool for **livestream e-commerce moderators**, plus an **Agent Skill** that lets an AI assistant (Claude) take over the repetitive parts: syncing the shift schedule, setting calendar reminders and checking logged hours.

While working as a moderator at a livestream e-commerce company, my day involved posting sales updates to the team every half hour, working out each host's share of sales, following a schedule that changed constantly, confirming tomorrow's streams with hosts, and checking my hours and pay. This project puts that manual work into one page, and hands the "read schedule → set reminders → check hours" loop to an AI assistant.

> This repository is a **de-identified version**. Rooms, hosts and moderators are fictional codes (Room A, Host B, Mod A…). Amounts and pay rules are sample values. It contains no real company, brand, staff or sales data.

## Features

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

## Getting started

1. Download the repository (or just `index.html`, `style.css` and `app.js`) and open `index.html` in a browser. No install or server needed.
2. The first load fills in demo data so you can click through straight away.
3. Replace the names in Settings and add shifts with Add a shift. With the AI assistant connected it syncs the schedule for you, so there's nothing to type in. The data format it writes is in [`examples/schedule.sample.json`](examples/schedule.sample.json).

Data stays in your own browser's `localStorage` and is never uploaded.

**FAQ**
- **If I tick "I'm in her group chat" or "rehearsal video", is it remembered?** Yes. Ticks, names and the schedule are saved in this device's browser and survive closing the page. They're only lost if you switch devices or clear browser data, so back up with Settings → Export all data.
- **A host changed her name or left?** In Settings → Names, edit the name in place (existing shifts update too) or tap Delete. Add new people in the box under each list.
- **Who do I ask about rehearsals and group chats?** Set each in Settings → About me. The two messages address the right person automatically.

## Connecting the AI assistant (Agent Skill)

[`agent/SKILL.md`](agent/SKILL.md) is a skill file for Claude. Once installed, a few short commands hand work to the assistant:

| Command | What the assistant does |
|---|---|
| `sync` | Reads the company's scheduling back office in the browser (you sign in yourself) and writes the schedule JSON back to the tool |
| `remind` | Adds start-time reminders for today's shifts to your phone calendar |
| `moved` | Reads the actual start times you submitted in the tool and moves later reminders to match |
| `hours` | Compares the hours logged in the tool with the back office records and lists any differences |

It can also look at a chat app's **list of group names** (for example WhatsApp Web), read-only, to tell whether you're already in a host's group.

See [`docs/workflow.md`](docs/workflow.md) for the full workflow and [`docs/architecture.md`](docs/architecture.md) for the technical structure.

## Tech stack

| Area | What's used |
|---|---|
| Web app | Vanilla **HTML / CSS / JavaScript**, no framework or build step. Mobile-first layout (iOS-style grouped cards, Notion colour palette) |
| Data | Browser **localStorage**. The private version used a **cloud document database** so phone and laptop stayed in sync and the AI assistant could read and write the same data; the public demo stores everything locally so no data leaves the browser |
| Logic | Per-minute pay engine (trial and standard rates, weekend / evening / late-night bonuses, add or highest), host context (back-to-back streams, breaks, solo shifts), **i18n** dictionary for Chinese / English |
| AI agent | **Claude** with an **Agent Skill** (`agent/SKILL.md`): **browser automation** to read the scheduling back office, phone **calendar** reminders, **scheduled tasks** for periodic sync, with written safety rules |
| Tooling | **Python** (standard library) hours checker; **Python + Playwright** script that generates the README screenshots |

## Tools

```bash
# Compare logged hours with a payslip (standard library only)
python tools/check_hours.py examples/export.sample.json examples/payslip.sample.csv

# Regenerate screenshot.png from the demo data
pip install playwright pillow && python -m playwright install chromium
python tools/screenshots.py
```

Sample output of the hours checker:

```
DIFFERENT        2026-12-14 room B 18:01  logged 1h59 vs payslip 1h29 (-30 min)
MISSING ON SLIP  2026-12-17 room A 14:02  logged 1h58
------------------------------------------------------------
Logged total : 51h25  (26 shifts)
Payslip total: 48h57  (25 shifts)
2 shift(s) to check.
```

## Project structure

```
index.html            page markup
style.css             styles
app.js                app logic (state, pay engine, messages, i18n)
agent/SKILL.md        skill file for the AI assistant
docs/                 workflow and architecture notes
tools/                Python scripts: hours check, screenshots
examples/             sample schedule, export and payslip
```

## ⚠️ Disclaimer

- Before connecting a scheduling system, chat app, calendar or any other third-party service, make sure **your employer and the platform allow it**, and follow their terms of service and data protection law (such as UK GDPR).
- The assistant **never** signs in for you, stores passwords or sends messages on your behalf. Anything meant to be sent is drafted only, and you send it yourself after checking.
- When it looks at a chat app it reads group names only. It does not read or store message content.
- Pay figures are estimates. Your payslip is final.
- This project is not affiliated with any livestream, e-commerce or messaging platform.

## How it was built

I built this tool from scratch, iterating with the AI coding assistant **Claude** while doing the job. I set the requirements, made the design decisions, and used it in real livestreams every day to find problems. Claude wrote and revised the code. The iteration history is in [`CHANGELOG.md`](CHANGELOG.md).

## License

[MIT](LICENSE)
