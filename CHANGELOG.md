# Changelog · 迭代记录

Built over about six weeks of real use as a livestream moderator. Each round came from a problem found during actual streams.
在约六周的真实场控工作中迭代。每一轮都来自直播中实际遇到的问题。

## UI refinement · 界面精修
- One spacing scale (4/8/12/16/24px), hairline cards instead of shadows, tighter corner radius. 统一间距（4/8/12/16/24）、细线卡片代替阴影、圆角收小
- Lists instead of boxes inside boxes; tags only for exceptions (solo shift, not in group). 用列表代替框套框；标签只标异常（单人场、未进群）
- Quieter actions: copy / WhatsApp as text buttons, one primary button per card. 复制和 WhatsApp 改成文字按钮，每张卡片只留一个主按钮
- Removed decorative emoji and cut explanatory text. 去掉装饰性 emoji，删减说明文字

## Public version · 公开版
- De-identified rebuild: fictional rooms, hosts and moderators; sample pay rules. 脱敏重写：虚构名单、示例工资规则
- Chinese / English interface toggle. 中英界面切换
- Removed workplace-specific notes. 去掉与具体公司相关的注意事项
- Apple-style grouped layout with the official Notion colour palette. 苹果风格分组布局 + Notion 官方配色
- Pay amounts hidden by default. 金额默认隐藏
- One-tap "Open in WhatsApp" for drafted messages. 消息一键在 WhatsApp 打开
- Add shifts with a simple form; JSON import moved under Advanced. 用表单手动加排班，JSON 导入收进高级

## Round 5 · Pay rules checked against pay received · 按实际到账工资校正规则
- Corrected the pay rules by checking them against pay actually received: per-minute pay, weekend bonus, evening and late-night bonuses. 对照实际到账工资校正规则：按分钟、周末、晚间 / 深夜加成
- Option to add bonuses together or take the highest. 加成可选叠加或取最高
- Taxi allowance only when ticked, not automatically. 打车补贴改为勾选才计算

## Round 4 · Usability rework · 体验重做
- Inputs saved automatically (typing mid-stream and losing it was the biggest pain). 输入自动保存（直播中来不及点保存是最大痛点）
- Today tab split into Today and Tomorrow; afternoons default to Tomorrow. 「今天」拆成今天 / 明天，下午默认显示明天
- Key inputs made larger and highlighted; secondary fields folded away. 关键输入框放大高亮，次要字段折叠
- Live line showing "this host's GMV = current − base", with a warning if negative. 实时显示「这位主播 GMV = 当前 − 基数」，为负时提醒

## Round 3 · Messages · 消息模板
- Host confirmations that pick the right wording for back-to-back shifts. 根据是否连场自动选确认话术
- Greetings without time of day (a "good evening" sent in the afternoon looked odd). 问候语去掉时间指向
- Solo-shift logic: only ask to join a group when no other moderator is there and I'm not already in it. 单人场拉群逻辑：只在没有其他场控、且还没进群时提示

## Round 2 · Schedule and reminders · 排班与提醒
- AI assistant reads the scheduling back office and syncs the schedule. AI 读取排班后台同步排班
- Phone calendar reminders added and moved by the assistant. AI 在手机日历中添加和调整提醒
- Scheduled sync a few times a week. 每周定时同步

## Round 1 · Reports and hours · 播报与工时
- Half-hour update and end-of-stream summary generator. 半小时播报和下播总结生成
- Hours and pay log, daily receipt. 工时工资记录、每日小票
