"""Browser checks for the built site. Usage: check_prerender.py <base_url> [screenshot_dir]
Fails on hydration errors, layout movement at load, missing content without scripts, or wrong page metadata."""
import re, sys, urllib.request, urllib.error
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip('/')
SHOTS = Path(sys.argv[2]) if len(sys.argv) > 2 else None
ORIGIN = 'https://ppsssj.is-a.dev'
get = lambda p: urllib.request.urlopen(BASE + p).read().decode()
paths = [u.removeprefix(ORIGIN) for u in re.findall(r'<loc>(.*?)</loc>', get('/sitemap.xml'))]
bad = []
def check(name, ok, detail=''):
    if not ok: bad.append(name)
    print('PASS' if ok else 'FAIL', name, detail if not ok else '')

check('sitemap lists home and projects', len(paths) == 10, paths)
try: urllib.request.urlopen(BASE + '/projects/none'); check('unknown address is 404', False)
except urllib.error.HTTPError as e: check('unknown address is 404', e.code == 404, e.code)

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h in ((1440, 900), (390, 844)):
        for path in paths:
            ctx = b.new_context(viewport={'width': w, 'height': h}, timezone_id='America/Los_Angeles', locale='en-US')
            page = ctx.new_page(); errors = []
            page.on('console', lambda m: errors.append(m.text[:300]) if m.type == 'error' and 'Failed to load resource' not in m.text and 'ERR_' not in m.text else None)
            page.on('pageerror', lambda e: errors.append(str(e)[:300]))
            page.goto(BASE + path, wait_until='load'); page.wait_for_timeout(1500)
            cls = page.evaluate("new Promise(r=>{let s=0;new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)s+=e.value})).observe({type:'layout-shift',buffered:true});setTimeout(()=>r(+s.toFixed(4)),200)})")
            tag = f'{path} {w}px'
            check(tag + ' no script or hydration error', not errors, errors[:2])
            check(tag + ' layout stays put', cls < 0.02, cls)
            if w == 1440:
                m = page.evaluate("({c:document.querySelector('link[rel=canonical]')?.href,t:document.title,o:document.querySelector('meta[property=\"og:title\"]')?.content,u:document.querySelector('meta[property=\"og:url\"]')?.content,h:document.querySelectorAll('h1').length})")
                check(tag + ' metadata', m['c'] == ORIGIN + path == m['u'] and m['t'] == m['o'] and m['h'] == 1, m)
            if SHOTS:
                SHOTS.mkdir(parents=True, exist_ok=True); page.screenshot(path=str(SHOTS / f"{path.strip('/').replace('/', '-') or 'home'}-{w}.png"))
            ctx.close()
    ctx = b.new_context(java_script_enabled=False); page = ctx.new_page()
    for path in paths:
        page.goto(BASE + path); n = len(page.locator('main').inner_text())
        check(path + ' readable without scripts', n > 800, n)
    ctx.close()
    page = b.new_page(); page.goto(BASE + '/projects/cogic'); page.wait_for_timeout(500)
    page.evaluate("history.pushState(null,'','/projects/peephole');dispatchEvent(new Event('pushstate'))"); page.wait_for_timeout(500)
    check('title follows in-page navigation', page.title().startswith('Peephole'), page.title())
    b.close()
print(f'{len(bad)} failed')
sys.exit(bool(bad))
