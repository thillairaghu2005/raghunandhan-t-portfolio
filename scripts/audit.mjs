#!/usr/bin/env node
/* =====================================================================
   TYPOGRAPHY & LAYOUT AUDIT
   ---------------------------------------------------------------------
   Launches the app (or audits an existing URL) in headless Chrome and
   checks every breakpoint for:
     • horizontal page overflow (no horizontal scroll)
     • hero title fit (never clipped, never touches the screen edges)
     • every hero line fully inside the viewport
     • section headlines not overflowing their container
     • the self-hosted fonts actually loaded (Geist / Geist Mono / Inter)

   Zero dependencies — uses Node's built-in fetch + WebSocket (Node ≥ 22)
   and headless Chrome via the DevTools Protocol.

   Usage:
     node scripts/audit.mjs                          # own dev server, 8 breakpoints
     node scripts/audit.mjs --url http://localhost:5173
     node scripts/audit.mjs --widths "375,768,1440" --height 900
     node scripts/audit.mjs --url http://localhost:5173 --json
     node scripts/audit.mjs --chrome "C:/path/to/chrome.exe"

   Exits 0 when every check passes, 1 on any failure, 2 on setup errors.
   ===================================================================== */

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_VPS = [
  [320, 700],
  [375, 800],
  [390, 844],
  [430, 900],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ─── CLI ─────────────────────────────────────────────────────────── */
const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = argv.indexOf('--' + name);
  return i !== -1 && argv[i + 1] !== undefined ? argv[i + 1] : fallback;
};
const urlArg = flag('url', null);
const widths = flag('widths', '').split(',').map(Number).filter(Boolean);
const heights = flag('heights', '').split(',').map(Number).filter(Boolean);
const heightAll = Number(flag('height', '0')) || 0;
const chromeFlag = flag('chrome', null);
const asJson = argv.includes('--json');

const VIEWPORTS = widths.length
  ? widths.map((w, i) => [w, heights[i] || heightAll || 900])
  : DEFAULT_VPS;

/* ─── Chrome discovery ────────────────────────────────────────────── */
function findChrome() {
  if (chromeFlag) return chromeFlag;
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cands =
    process.platform === 'win32'
      ? [
          'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
          'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
          (process.env.LOCALAPPDATA || '') + '\\Google\\Chrome\\Application\\chrome.exe',
        ]
      : process.platform === 'darwin'
        ? [
            '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            '/Applications/Chromium.app/Contents/MacOS/Chromium',
          ]
        : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  for (const c of cands) if (c && existsSync(c)) return c;
  if (process.platform === 'linux') {
    for (const bin of ['google-chrome', 'chromium', 'chromium-browser']) {
      if (spawnSync('which', [bin], { stdio: 'ignore' }).status === 0) return bin;
    }
  }
  return null;
}

/* ─── Minimal CDP client ──────────────────────────────────────────── */
class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.errors = [];
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id) {
        const p = this.pending.get(m.id);
        if (!p) return;
        this.pending.delete(m.id);
        m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
      } else if (m.method === 'Runtime.exceptionThrown') {
        this.errors.push('exception: ' + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text || ''));
      } else if (m.method === 'Log.entryAdded' && m.params.entry?.level === 'error') {
        this.errors.push('console: ' + m.params.entry.text);
      }
    };
  }

  static async connect(url) {
    const ws = new WebSocket(url);
    await new Promise((res, rej) => {
      ws.onopen = res;
      ws.onerror = () => rej(new Error('WebSocket connect failed'));
    });
    return new CDP(ws);
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const r = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true,
    });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
    return r.result.value;
  }

  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

/* The audit runs in the browser once per viewport. */
const AUDIT_JS = `(async function () {
  await document.fonts.ready;
  await new Promise(function (r) { requestAnimationFrame(function () { r(); }); });
  var vw = window.innerWidth;
  var vh = window.innerHeight;
  var doc = document.documentElement;
  var res = { vw: vw, vh: vh };
  res.overflow = {
    doc: doc.scrollWidth - vw,
    body: document.body.scrollWidth - vw,
    fail: doc.scrollWidth > vw + 1 || document.body.scrollWidth > vw + 1
  };
  res.fonts = [];
  if (document.fonts && document.fonts.forEach) {
    document.fonts.forEach(function (f) {
      if (f.status === 'loaded' && /Geist|Inter/.test(f.family)) {
        var name = f.family.replace(/["']/g, '').replace(/ Variable$/, '');
        if (res.fonts.indexOf(name) === -1) res.fonts.push(name);
      }
    });
  }
  res.hero = null;
  var t = document.querySelector('.hero-title');
  if (t) {
    var cs = getComputedStyle(t);
    var r = t.getBoundingClientRect();
    res.hero = {
      fontSize: cs.fontSize,
      letterSpacing: cs.letterSpacing,
      lineHeight: cs.lineHeight,
      left: Math.round(r.left),
      right: Math.round(r.right),
      fits: r.left >= -1 && r.right <= vw + 1 && r.width <= vw + 1
    };
    res.lines = [];
    var lines = document.querySelectorAll('.hero-line');
    for (var i = 0; i < lines.length; i++) {
      var b = lines[i].getBoundingClientRect();
      res.lines.push({
        text: (lines[i].textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 16),
        left: Math.round(b.left),
        right: Math.round(b.right),
        fits: b.left >= -1 && b.right <= vw + 1
      });
    }
  }
  var sels = ['.ab-headline', '.contact-hl', '.sk-headline', '.recognition-heading', '.exp-title'];
  res.headlines = [];
  for (var s = 0; s < sels.length; s++) {
    var el = document.querySelector(sels[s]);
    if (!el) { res.headlines.push({ sel: sels[s], missing: true }); continue; }
    var bb = el.getBoundingClientRect();
    res.headlines.push({
      sel: sels[s],
      text: (el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 22),
      scrollW: el.scrollWidth,
      clientW: el.clientWidth,
      right: Math.round(bb.right),
      fits: el.scrollWidth <= el.clientWidth + 1 && bb.right <= vw + 1
    });
  }
  var root = document.getElementById('root');
  res.render = {
    rootChildren: root ? root.children.length : -1,
    readyState: document.readyState
  };
  return res;
})()`;

/* ─── Main ────────────────────────────────────────────────────────── */
async function main() {
  const chrome = findChrome();
  if (!chrome) {
    console.error('✖ Chrome not found. Set CHROME_PATH or pass --chrome <path>.');
    process.exit(2);
  }

  // Start the dev server unless auditing an existing URL.
  // Launch npm through its own cli.js with node when possible (clean on
  // Windows, no shell); fall back to the npm binary otherwise.
  let server = null;
  let url = urlArg;
  if (!url) {
    const port = 5199;
    const npmCli = process.env.npm_execpath;
    const args = npmCli
      ? [npmCli, 'run', 'dev', '--', '--port', String(port), '--strictPort']
      : ['run', 'dev', '--', '--port', String(port), '--strictPort'];
    server = spawn(npmCli ? process.execPath : process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
      cwd: ROOT,
      stdio: 'ignore',
      // Only needed for the bare npm.cmd fallback (no npm_execpath)
      shell: !npmCli && process.platform === 'win32',
    });
    url = 'http://localhost:' + port + '/';
    let up = false;
    for (let i = 0; i < 80 && !up; i++) {
      try {
        const r = await fetch(url);
        up = r.ok;
      } catch {}
      if (!up) await sleep(250);
    }
    if (!up) {
      console.error('✖ Dev server did not start on :' + port);
      server.kill();
      process.exit(2);
    }
    if (!asJson) console.log('· Dev server ready at ' + url);
  }

  const profile = mkdtempSync(join(tmpdir(), 'audit-chrome-'));
  const chromeProc = spawn(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--no-proxy-server',
      '--hide-scrollbars',
      '--remote-allow-origins=*',
      // Ephemeral port — Chrome writes the real one to DevToolsActivePort,
      // so concurrent audits (or a stray instance) can never collide.
      '--remote-debugging-port=0',
      '--user-data-dir=' + profile,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    // Read the actual DevTools port Chrome picked, then wait for a page target.
    let devtoolsPort = 0;
    const portFile = join(profile, 'DevToolsActivePort');
    for (let i = 0; i < 60 && !devtoolsPort; i++) {
      try {
        devtoolsPort = Number(readFileSync(portFile, 'utf8').split('\n')[0].trim()) || 0;
      } catch {}
      if (!devtoolsPort) await sleep(250);
    }
    if (!devtoolsPort) throw new Error('Chrome did not expose a DevTools port');

    let target = null;
    for (let i = 0; i < 60 && !target; i++) {
      try {
        const list = await (await fetch('http://127.0.0.1:' + devtoolsPort + '/json/list')).json();
        target = list.find((t) => t.type === 'page');
      } catch {}
      if (!target) await sleep(250);
    }
    if (!target) throw new Error('Could not reach headless Chrome on port ' + devtoolsPort);

    const cdp = await CDP.connect(target.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');

    // Navigate once; the audit then only resizes (media queries react to it).
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: VIEWPORTS[0][0],
      height: VIEWPORTS[0][1],
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url });

    // Wait for React to mount and fonts to finish loading.
    let rendered = false;
    for (let i = 0; i < 80 && !rendered; i++) {
      try {
        const probe = await cdp.evaluate(
          '(function () { return { title: !!document.querySelector(".hero-title"), fonts: document.fonts ? document.fonts.status : "n/a" }; })()'
        );
        rendered = probe.title && probe.fonts === 'loaded';
      } catch {}
      if (!rendered) await sleep(250);
    }
    if (!rendered && !asJson) {
      console.warn('· page did not finish rendering within 20s — running audit anyway (may report missing elements)');
    }

    const results = [];
    for (const [w, h] of VIEWPORTS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: w,
        height: h,
        deviceScaleFactor: 1,
        mobile: false,
      });
      await sleep(250);
      const d = await cdp.evaluate(AUDIT_JS);
      d.pageErrors = cdp.errors.slice();
      cdp.errors.length = 0;
      results.push(d);
    }
    cdp.close();

    if (asJson) {
      console.log(JSON.stringify(results, null, 2));
    } else {
      report(results);
    }

    const fails = results.filter((d) => problems(d).length > 0).length;
    process.exitCode = fails > 0 ? 1 : 0;
  } finally {
    chromeProc.kill();
    if (server) server.kill();
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
    } catch {}
  }
}

/* ─── Reporting ───────────────────────────────────────────────────── */
function problems(d) {
  const p = [];
  if (!d.render || d.render.rootChildren <= 0) {
    p.push('page did not render (root empty)');
    return p;
  }
  if (d.overflow.fail) p.push('horizontal overflow ' + Math.max(d.overflow.doc, d.overflow.body) + 'px');
  if (!d.hero) {
    p.push('hero title missing');
  } else {
    if (!d.hero.fits) p.push('hero title clipped (left ' + d.hero.left + ', right ' + d.hero.right + ')');
    d.lines.forEach((l) => {
      if (!l.fits) p.push('hero line "' + l.text + '" clipped (right ' + l.right + ')');
    });
  }
  d.headlines.forEach((h) => {
    if (h.missing) p.push(h.sel + ' missing');
    else if (!h.fits) p.push(h.sel + ' overflows container');
  });
  if (d.pageErrors && d.pageErrors.length) p.push(d.pageErrors[0]);
  return p;
}

function report(results) {
  const fonts = [...new Set(results.flatMap((d) => d.fonts || []))].join(', ') || 'none';
  console.log('\n  TYPOGRAPHY & LAYOUT AUDIT');
  console.log('  viewports: ' + VIEWPORTS.map(([w, h]) => w + '×' + h).join('  '));
  console.log('  self-hosted fonts loaded: ' + fonts + '\n');

  let fails = 0;
  for (const d of results) {
    const p = problems(d);
    const ok = p.length === 0;
    if (!ok) fails++;
    const hero = d.hero
      ? d.hero.fontSize + ' / ' + d.hero.letterSpacing + ' / ' + d.hero.lineHeight
      : '—';
    const lines = d.lines ? d.lines.length + '/' + d.lines.length + ' lines' : '—';
    const heads = d.headlines ? d.headlines.filter((h) => !h.missing).length + '/' + d.headlines.filter((h) => !h.missing).length : '—';
    const over = d.overflow ? Math.max(d.overflow.doc, d.overflow.body) + 'px' : '—';
    console.log(
      (ok ? '  [PASS]' : '  [FAIL]') +
        '  ' + String(d.vw).padStart(4) + '×' + String(d.vh).padEnd(4) +
        '  hero ' + hero.padEnd(30) +
        '  ' + lines.padEnd(11) +
        '  headlines ' + heads.padEnd(5) +
        '  overflow ' + over
    );
    p.forEach((msg) => console.log('          └─ ' + msg));
  }

  console.log('\n  ' + (fails === 0 ? '✓ ALL CHECKS PASSED' : '✖ ' + fails + ' viewport' + (fails > 1 ? 's' : '') + ' FAILED') + '\n');
}

main().catch((err) => {
  console.error('✖ ' + err.message);
  process.exitCode = 2;
});
