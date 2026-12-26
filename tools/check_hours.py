"""Compare hours logged in the web tool with the hours on a payslip.

Usage:
    python tools/check_hours.py examples/export.sample.json examples/payslip.sample.csv

- The JSON is what Settings -> "Export all data" copies to the clipboard (save it to a file).
- The CSV has one row per shift: date,room,start,end  (times as HH:MM, 24-hour).

Rows are matched by date + room + start time. The script lists shifts that are
missing on either side and shifts whose duration differs, then prints both totals.
Only the standard library is used.
"""
import csv
import json
import sys


def minutes(start: str, end: str) -> int:
    sh, sm = map(int, start.split(":"))
    eh, em = map(int, end.split(":"))
    n = (eh * 60 + em) - (sh * 60 + sm)
    return n + 1440 if n < 0 else n  # crosses midnight


def fmt(n: int) -> str:
    return f"{n // 60}h{n % 60:02d}"


def load_log(path: str) -> dict:
    data = json.load(open(path, encoding="utf-8"))
    return {(e["d"], e["r"], e["s"]): minutes(e["s"], e["e"]) for e in data["worklog"]}


def load_payslip(path: str) -> dict:
    with open(path, newline="", encoding="utf-8") as f:
        return {(r["date"], r["room"], r["start"]): minutes(r["start"], r["end"]) for r in csv.DictReader(f)}


def main(log_path: str, slip_path: str) -> int:
    log, slip = load_log(log_path), load_payslip(slip_path)
    issues = 0
    for key in sorted(set(log) | set(slip)):
        d, r, s = key
        a, b = log.get(key), slip.get(key)
        if a is None:
            print(f"ONLY ON PAYSLIP  {d} room {r} {s}  {fmt(b)}")
        elif b is None:
            print(f"MISSING ON SLIP  {d} room {r} {s}  logged {fmt(a)}")
        elif a != b:
            print(f"DIFFERENT        {d} room {r} {s}  logged {fmt(a)} vs payslip {fmt(b)} ({b - a:+d} min)")
        else:
            continue
        issues += 1
    print("-" * 60)
    print(f"Logged total : {fmt(sum(log.values()))}  ({len(log)} shifts)")
    print(f"Payslip total: {fmt(sum(slip.values()))}  ({len(slip)} shifts)")
    print("All shifts match." if not issues else f"{issues} shift(s) to check.")
    return 1 if issues else 0


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1], sys.argv[2]))
