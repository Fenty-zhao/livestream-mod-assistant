"""Generate the README screenshot from the demo data.

Usage:
    pip install playwright pillow && python -m playwright install chromium
    python tools/screenshots.py

Opens index.html in a headless browser at phone size, captures four screens
(Today, Tomorrow, Report, Receipt) and joins them into screenshot.png.
"""
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PAGE = (ROOT / "index.html").as_uri()
OUT = ROOT / "screenshot.png"


def capture() -> list[Path]:
    shots = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        pg = browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        pg.goto(PAGE)
        pg.evaluate("localStorage.clear()")  # start from fresh demo data
        pg.reload()

        def shot(name):
            path = ROOT / f".shot_{name}.png"
            pg.wait_for_timeout(300)
            pg.screenshot(path=str(path))
            shots.append(path)

        # 1. Today: a host's day and timed messages
        pg.click('[data-tab="today"]')
        pg.click('#subSeg [data-sub="td"]')
        pg.click('[data-pick="1"]')
        pg.evaluate("window.scrollTo(0, 0)")
        shot("today")

        # 2. Tomorrow: host detail with confirmation message
        pg.click('#subSeg [data-sub="tm"]')
        pg.evaluate("document.getElementById('tmHostCard').scrollIntoView(); window.scrollBy(0, -120)")
        shot("tomorrow")

        # 3. Report: half-hour update
        pg.click('[data-tab="today"]')
        pg.click('#subSeg [data-sub="td"]')
        pg.click('[data-pick="0"]')
        pg.click("#goReport")
        pg.click("#plus")
        pg.click("#plus")
        pg.fill("#cur", "186")
        pg.evaluate("window.scrollTo(0, 470)")
        shot("report")

        # 4. Receipt with pay revealed
        pg.click('[data-tab="hours"]')
        pg.locator("[data-rcpt]").nth(1).click()
        pg.wait_for_timeout(800)
        pg.click("#rcShow")
        shot("receipt")
        browser.close()
    return shots


def join(paths: list[Path]) -> None:
    ims = [Image.open(p) for p in paths]
    w, h = ims[0].size
    gap = 40
    sheet = Image.new("RGB", (w * len(ims) + gap * (len(ims) + 1), h + gap * 2), (240, 239, 235))
    for i, im in enumerate(ims):
        sheet.paste(im, (gap + i * (w + gap), gap))
    sheet = sheet.resize((sheet.width // 2, sheet.height // 2), Image.LANCZOS)
    sheet.save(OUT)
    for p in paths:
        p.unlink()
    print(f"Saved {OUT.name} ({sheet.width}x{sheet.height})")


if __name__ == "__main__":
    join(capture())
