// brand.js — هوية النشاط: ضبط مقاس اللوجو + استخراج الألوان + تطبيقها (دارك/لايت) + الخط.
// مشترك بين النظام (index.html) وصفحة الحجز (Book.html). مفيش أي inline style ولا eval (متوافق مع الـ CSP).
(function (g) {
  'use strict';
  var HEX = /^#[0-9a-f]{6}$/i;
  var LS_KEY = 'platepro_brand';

  var FONTS = {
    cairo:   { label: 'Cairo',                fam: 'Cairo' },
    tajawal: { label: 'Tajawal',              fam: 'Tajawal' },
    almarai: { label: 'Almarai',              fam: 'Almarai' },
    plex:    { label: 'IBM Plex Sans Arabic', fam: 'IBM Plex Sans Arabic' },
    kufi:    { label: 'Noto Kufi Arabic',     fam: 'Noto Kufi Arabic' },
    messiri: { label: 'El Messiri',           fam: 'El Messiri' }
  };
  function stack(key) { var f = FONTS[key] || FONTS.cairo; return "'" + f.fam + "','Cairo',system-ui,sans-serif"; }

  // ---------- ألوان ----------
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function hex2rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function rgb2hex(r, g, b) { return '#' + [r, g, b].map(function (x) { x = clamp(Math.round(x), 0, 255); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) {
      s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)); else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  }
  function hsl2rgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    if (!s) return [l * 255, l * 255, l * 255];
    var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    function f(t) { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < .5) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; }
    return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
  }
  function hsl2hex(h, s, l) { var c = hsl2rgb(h, s, l); return rgb2hex(c[0], c[1], c[2]); }
  function lum(hex) {
    var c = hex2rgb(hex).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function onColor(bg) { return contrast(bg, '#111111') >= contrast(bg, '#ffffff') ? '#111111' : '#ffffff'; }
  function rgba(hex, a) { var c = hex2rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  // لون مناسب للمود (دارك/لايت): بيثبّت الدرجة عشان القراءة تفضل واضحة
  function tune(hex, light) {
    var c = hex2rgb(hex), hsl = rgb2hsl(c[0], c[1], c[2]), h = hsl[0], s = hsl[1], l = hsl[2];
    if (s < .12) l = light ? clamp(l, .12, .28) : clamp(l, .72, .92);
    else l = light ? clamp(l, .36, .52) : clamp(l, .52, .68);
    return hsl2hex(h, s, l);
  }
  function shade(hex, dl) { var c = hex2rgb(hex), x = rgb2hsl(c[0], c[1], c[2]); return hsl2hex(x[0], x[1], clamp(x[2] + dl, .05, .95)); }

  // ---------- معالجة الصورة ----------
  function loadImg(src) {
    return new Promise(function (res, rej) {
      var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { rej(new Error('bad image')); }; i.src = src;
    });
  }
  function dist(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]); }

  // قص الهوامش الفاضية (شفافة أو بلون الخلفية) وتحديد لون الخلفية
  function trim(cv) {
    var w = cv.width, h = cv.height, ctx = cv.getContext('2d'), d = ctx.getImageData(0, 0, w, h).data;
    function px(x, y) { var i = (y * w + x) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; }
    var corners = [px(0, 0), px(w - 1, 0), px(0, h - 1), px(w - 1, h - 1)];
    var transparent = corners.filter(function (c) { return c[3] < 200; }).length >= 3;
    var hasAlpha = false;
    for (var k = 3; k < d.length; k += 16) { if (d[k] < 250) { hasAlpha = true; break; } }
    var bg = null, uniform = false;
    if (!transparent) {
      bg = [0, 1, 2].map(function (i) { return Math.round(corners.reduce(function (s, c) { return s + c[i]; }, 0) / 4); });
      uniform = corners.every(function (c) { return dist(c, bg) < 60; });
    }
    var x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var i = (y * w + x) * 4, keep;
      if (transparent) keep = d[i + 3] > 24; else if (uniform) keep = dist([d[i], d[i + 1], d[i + 2]], bg) > 54 && d[i + 3] > 24; else keep = true;
      if (keep) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 < 0 || (!transparent && !uniform)) { x0 = 0; y0 = 0; x1 = w - 1; y1 = h - 1; }
    var pad = Math.round(Math.max(x1 - x0, y1 - y0) * (transparent || uniform ? .04 : 0));
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
    var out = document.createElement('canvas'); out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    out.getContext('2d').drawImage(cv, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return { canvas: out, hasAlpha: hasAlpha || transparent, bg: (!transparent && uniform) ? rgb2hex(bg[0], bg[1], bg[2]) : null };
  }

  // استخراج 3 ألوان (رئيسي/ثانوي/فرعي) من الصورة
  function palette(cv, bgHex) {
    var W = 72, k = Math.min(1, W / Math.max(cv.width, cv.height));
    var sc = document.createElement('canvas'); sc.width = Math.max(1, Math.round(cv.width * k)); sc.height = Math.max(1, Math.round(cv.height * k));
    var sx = sc.getContext('2d'); sx.drawImage(cv, 0, 0, sc.width, sc.height);
    var d = sx.getImageData(0, 0, sc.width, sc.height).data, bins = {}, total = 0;
    // الخلفية بتتتجاهل إلا لو هي نفسها لون مميّز (مثلاً خلفية ذهبية)
    var bgRgb = null;
    if (bgHex) { var bc = hex2rgb(bgHex), bh = rgb2hsl(bc[0], bc[1], bc[2]); if (!(bh[1] > .3 && bh[2] > .2 && bh[2] < .85)) bgRgb = bc; }
    for (var i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 128) continue;
      if (bgRgb && dist([d[i], d[i + 1], d[i + 2]], bgRgb) < 48) continue;
      var key = ((d[i] >> 4) << 8) | ((d[i + 1] >> 4) << 4) | (d[i + 2] >> 4), b = bins[key] || (bins[key] = { n: 0, r: 0, g: 0, b: 0 });
      b.n++; b.r += d[i]; b.g += d[i + 1]; b.b += d[i + 2]; total++;
    }
    var list = Object.keys(bins).map(function (key) {
      var b = bins[key], r = b.r / b.n, g = b.g / b.n, bl = b.b / b.n, hsl = rgb2hsl(r, g, bl);
      var lw = hsl[2] < .1 ? .1 : hsl[2] > .94 ? .15 : 1;
      return { r: r, g: g, b: bl, h: hsl[0], s: hsl[1], l: hsl[2], n: b.n, score: b.n * Math.pow(.12 + hsl[1], 2) * lw };
    }).filter(function (c) { return c.n >= Math.max(2, total * .012); }).sort(function (a, b) { return b.score - a.score; });
    function far(a, b) {
      if (a.s > .2 && b.s > .2) { var dh = Math.abs(a.h - b.h); dh = Math.min(dh, 360 - dh); return dh >= 28 || Math.abs(a.l - b.l) >= .3; }
      return Math.abs(a.l - b.l) >= .3 || (a.s > .2) !== (b.s > .2);
    }
    var chosen = [];
    function pick(allowExtreme) {
      list.forEach(function (c) {
        if (chosen.length >= 3 || (!allowExtreme && (c.l < .13 || c.l > .93))) return;
        if (chosen.every(function (o) { return far(o, c); })) chosen.push(c);
      });
    }
    pick(false); if (!chosen.length) pick(true);
    var hexes = chosen.map(function (c) { return rgb2hex(c.r, c.g, c.b); });
    if (!hexes.length) hexes.push('#E5A91C');
    // لو اللوجو لونه واحد: الثانوي والفرعي درجات أغمق/أفتح من نفس اللون (شكل متناسق)
    var p = rgb2hsl.apply(null, hex2rgb(hexes[0]));
    if (hexes.length < 2) hexes.push(hsl2hex(p[0], p[1], clamp(p[2] + (p[2] > .5 ? -.2 : .2), .1, .9)));
    if (hexes.length < 3) hexes.push(hsl2hex(p[0], clamp(p[1] * .9, 0, 1), clamp(p[2] + (p[2] > .5 ? .18 : -.18), .1, .9)));
    return hexes.slice(0, 3);
  }

  // ملف صورة -> { dataUrl, bg, colors:[p,s,a] }
  function processFile(file) {
    return new Promise(function (res, rej) {
      if (!file || ['image/png', 'image/jpeg', 'image/webp'].indexOf(file.type) < 0 || file.size > 3 * 1024 * 1024) { rej(new Error('bad file')); return; }
      var url = URL.createObjectURL(file);
      loadImg(url).then(function (img) {
        URL.revokeObjectURL(url);
        var k = Math.min(1, 512 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(img.width * k)); cv.height = Math.max(1, Math.round(img.height * k));
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        var t = trim(cv), colors = palette(t.canvas, t.bg), out = t.canvas, data = '', scale = 1;
        for (var tries = 0; tries < 6; tries++) {
          var c2 = out;
          if (scale < 1) { c2 = document.createElement('canvas'); c2.width = Math.max(1, Math.round(out.width * scale)); c2.height = Math.max(1, Math.round(out.height * scale)); c2.getContext('2d').drawImage(out, 0, 0, c2.width, c2.height); }
          data = t.hasAlpha ? c2.toDataURL('image/png') : c2.toDataURL('image/jpeg', .9);
          if (data.length < 200000) break; scale *= .75;
        }
        res({ dataUrl: data, bg: t.hasAlpha ? null : t.bg, colors: colors });
      }).catch(function (e) { URL.revokeObjectURL(url); rej(e); });
    });
  }
  // لوجو موجود (data: أو https) -> ألوان (للصفحات اللي ماعندهاش هوية محفوظة)
  function colorsFromUrl(src) {
    return loadImg(src).then(function (img) {
      var cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
      cv.getContext('2d').drawImage(img, 0, 0);
      var t = trim(cv); return { colors: palette(t.canvas, t.bg), bg: t.hasAlpha ? null : t.bg };
    });
  }

  // ---------- التحقق والتخزين ----------
  var LOGO_RE = /^(data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+|https:\/\/[^\s"'<>]+)$/;
  function validate(o) {
    if (!o || typeof o !== 'object') return null;
    var b = { on: !!o.on, font: FONTS[o.font] ? o.font : 'cairo' };
    ['p', 's', 'a'].forEach(function (k) { if (typeof o[k] === 'string' && HEX.test(o[k])) b[k] = o[k].toLowerCase(); });
    if (Array.isArray(o.ex) && o.ex.length === 3 && o.ex.every(function (x) { return typeof x === 'string' && HEX.test(x); })) b.ex = o.ex.map(function (x) { return x.toLowerCase(); });
    if (typeof o.bg === 'string' && HEX.test(o.bg)) b.bg = o.bg.toLowerCase();
    if (typeof o.logo === 'string' && o.logo.length < 380000 && LOGO_RE.test(o.logo)) b.logo = o.logo;
    if (b.on && !(b.p && b.s && b.a)) b.on = false;
    return b;
  }
  function load() { try { return validate(JSON.parse(localStorage.getItem(LS_KEY) || 'null')); } catch (e) { return null; } }
  function store(b) { try { if (b) localStorage.setItem(LS_KEY, JSON.stringify(b)); else localStorage.removeItem(LS_KEY); } catch (e) { /* التخزين ممتلئ */ } }

  // ---------- التطبيق ----------
  var cur = null, follow = 'attr', inited = false;
  var ROOT = document.documentElement;
  function isLight() {
    if (follow === 'system') return !!(g.matchMedia && g.matchMedia('(prefers-color-scheme: light)').matches);
    return ROOT.getAttribute('data-theme') === 'light';
  }
  var VARS = ['--primary', '--primary-dark', '--primary-light', '--primary-glow', '--on-primary', '--secondary', '--secondary-soft', '--accent', '--accent-soft',
    '--pri', '--on-pri', '--sec', '--acc', '--logo-bg', '--font', '--mono'];
  function clear() { VARS.forEach(function (v) { ROOT.style.removeProperty(v); }); }
  function set(n, v) { ROOT.style.setProperty(n, v); }
  function apply(b) {
    cur = b || null; clear();
    if (!b) return;
    var light = isLight();
    if (b.font && b.font !== 'cairo') { set('--font', stack(b.font)); set('--mono', stack(b.font)); }
    if (b.bg) set('--logo-bg', b.bg);
    if (!b.on) return;
    var p = tune(b.p, light), s = tune(b.s, light), a = tune(b.a, light), on = onColor(p);
    set('--primary', p); set('--primary-dark', shade(p, light ? -.07 : -.06)); set('--primary-light', shade(p, .08));
    set('--primary-glow', rgba(p, light ? .14 : .13)); set('--on-primary', on);
    set('--secondary', s); set('--secondary-soft', rgba(s, .14));
    set('--accent', a); set('--accent-soft', rgba(a, .14));
    set('--pri', p); set('--on-pri', on); set('--sec', s); set('--acc', a);
  }
  function init(opts) {
    if (opts && opts.follow) follow = opts.follow;
    if (inited) return; inited = true;
    var again = function () { if (cur) apply(cur); };
    if (follow === 'system' && g.matchMedia) {
      var mq = g.matchMedia('(prefers-color-scheme: light)');
      if (mq.addEventListener) mq.addEventListener('change', again); else if (mq.addListener) mq.addListener(again);
    } else if (g.MutationObserver) {
      new MutationObserver(again).observe(ROOT, { attributes: true, attributeFilter: ['data-theme'] });
    }
  }

  g.Brand = { FONTS: FONTS, init: init, apply: apply, clear: clear, validate: validate, load: load, store: store,
    processFile: processFile, colorsFromUrl: colorsFromUrl, tune: tune, onColor: onColor, current: function () { return cur; } };
})(window);