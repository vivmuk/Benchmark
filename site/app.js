(function () {
  var B = window.BENCH, main = document.getElementById('main');
  var mc = document.getElementById('modelCount');
  if (mc) mc.textContent = B.models.length;
  var slc = document.getElementById('slCount');
  if (slc && window.SPEEDLAB) slc.textContent = window.SPEEDLAB.models.length;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (v) { return v == null ? 'n/a' : '$' + (v < 0.01 ? v.toFixed(4) : v.toFixed(2)); };
  var num = function (v) { return v == null ? 'n/a' : Number(v).toLocaleString('en-US'); };

  var PAGE = 6, MAX_LIVE = 3;
  var state = { tab: 'alpaca', labs: [], q: '', sort: null, shown: 0 };
  var FRESH_DAYS = 21;

  var TABS = {
    alpaca: {
      title: 'Alpaca walking',
      q: 'Can a model draw a believable walking alpaca in one shot?',
      lede: 'One prompt, one attempt: an animated alpaca drawn in code. Every card below is the model\'s own HTML — the three nearest the middle of your view run live, the rest show a still frame.',
      how: 'The prompt asks for one self-contained HTML file drawing an alpaca in code, walking in a believable loop, in a small tasteful scene, filling 1280x720. Scoring is pairwise rather than absolute, because a 0-4 judgement moves between runs while a comparison does not: ' + (B.pairwise_pairs || 0) + ' head-to-head matchups across the field. In each matchup a vision judge sees both stills side by side and picks the better anatomy and the better craft, and Jev compares the two fact sheets - jointed legs, where the legs attach, ears, tail, detached parts, artifacts - and casts two more votes. A model\'s score is its smoothed win rate over the matchups it played. Measured cadence, smoothness and neck-to-body ratios stay on the card as diagnostics and do not vote.'
    },
    design: {
      title: 'Front-end design',
      q: 'Can it design a whole landing page that hangs together?',
      lede: 'One prompt for a complete landing page: "Dune Line", an overnight desert train to a neon city. Click any card to open the real page.',
      how: 'One prompt, one attempt, full output budget. Required: nav, hero, three features, a four-departure timetable, three pricing tiers, a testimonial and a footer. A full-page screenshot at 1280px is scored by the same two judges on typography, layout, colour, completeness and originality. A card that prints a reasoning setting was scored at that setting, not at the model default.'
    },
    recreate: {
      title: 'Image recreation',
      q: 'Can it read an image and describe it precisely enough to rebuild it?',
      lede: 'The model looks at the original image and writes a prompt to recreate it. The same image model then paints that prompt. Closer to the original is better.',
      how: 'The original was made once with ' + B.image_model + '. Each contestant sees only the image and writes a prompt of at most 250 words. That prompt goes to ' + B.image_model + ' unchanged, one attempt. The two judges compare original and recreation on subjects, layout, colour, style and overall likeness. Image models are random, so small gaps between neighbours are noise.'
    },
    speed: {
      title: 'Tokens per second',
      q: 'How fast does the text actually arrive?',
      lede: 'How fast does text actually arrive? Same 500-word writing task for every model, streamed, three runs.',
      how: 'Tokens per second = billed output tokens (including hidden reasoning tokens) divided by total wall-clock seconds from request to last token. The figure is the median of three runs; the range shows the slowest and fastest run. Time to first word is how long you wait before visible text starts. Measured from one machine on one evening, so treat it as a snapshot. The catalogue-wide version of these measurements, across all ' + ((window.SPEEDLAB && window.SPEEDLAB.catalog) || 145) + ' text models, is the Speed lab tab.'
    },
    value: {
      title: 'Value per token',
      q: 'How much correct work does each token actually buy?',
      lede: 'How much correct work does each output token buy? Twelve questions with exact answers, checked by code, no judge.',
      how: 'Twelve short questions (arithmetic, counting, dates, number theory) whose answers were computed in Python. Value per token = correct answers per 1,000 billed output tokens, reasoning tokens included. A model that thinks for 8,000 tokens to get the same answers as one that uses 800 scores a tenth as much. Correct per $1 folds in the price of a token. The value index is the geometric mean of both axes, each scaled so the best model scores 100.'
    },
    speedlab: {
      title: 'Speed lab',
      q: 'How fast does every model on the Venice API answer?',
      lede: 'Every text model in the Venice catalogue — ' + ((window.SPEEDLAB && window.SPEEDLAB.catalog) || 144) + ' ids, e2ee and uncensored variants included — timed the same way across two back-to-back sweeps: time to first token, time to the first visible word, streaming speed, a 120-word answer, and a ~4,000-token prompt. Every figure is the median of all runs.',
      how: 'Time to first token is the wait from sending the request to the first streamed token; a hidden reasoning token counts. First word is the first visible character, so a model that thinks before it speaks shows the gap. Note that some providers deliver the whole short reply in one SSE chunk after a pause: for them the first-token number is the time to the complete reply, which is what any client sees. Tokens per second is billed output tokens (reasoning included) divided by total wall-clock seconds for the 120-word task ("Write a plain-prose explanation, about 120 words long, of how a bicycle works"), so it includes the wait; the 120-word answer column is that wall clock. The 4k prompt is one fixed ~4,000-token document followed by a one-word question: the column is seconds to its first token, and the small number is its token count divided by that time. Every model runs at its own default reasoning effort, printed under its name. First token and first word come from "Describe the ocean in one short sentence."; tokens per second, the 120-word answer and the 4k prompt each come from their own probe. Two full sweeps were run back to back on the evening of 18 December, giving each model up to six pings and four of each other probe; every figure is the median of all successful runs across both sweeps (the tooltip on a bar shows its run count, range and, for first token, each sweep\'s own median). One machine, one evening: treat it as a snapshot, and small gaps between neighbours are noise.'
    }
  };

  var ORDER = ['alpaca', 'design', 'recreate', 'speed', 'value', 'speedlab'];

  var SORTS = {
    alpaca: [['score', 'Score'], ['new', 'Newest'], ['cheap', 'Cheapest'], ['tokens', 'Fewest tokens']],
    design: [['score', 'Score'], ['new', 'Newest'], ['cheap', 'Cheapest'], ['tokens', 'Fewest tokens']],
    recreate: [['score', 'Score'], ['new', 'Newest'], ['cheap', 'Cheapest']],
    speed: [['tps', 'Tokens/s'], ['new', 'Newest'], ['cheap', 'Cheapest']],
    value: [['index', 'Index'], ['per_1k', 'Correct/1k'], ['per_dollar', 'Per $1'], ['new', 'Newest']]
  };

  function isFresh(m) {
    var t = Date.parse(m.released || ''), g = Date.parse(B.generated || '');
    return t && g && (g - t) / 86400000 <= FRESH_DAYS;
  }
  function inScope(m) {
    if (state.labs.length && state.labs.indexOf(m.lab) < 0) return false;
    if (state.q && (m.name + ' ' + m.lab).toLowerCase().indexOf(state.q.toLowerCase()) < 0) return false;
    return true;
  }
  function activeSort(key) { return state.sort && SORTS[key].some(function (s) { return s[0] === state.sort; }) ? state.sort : SORTS[key][0][0]; }
  function sortVal(key, mode, m) {
    var d = m[key] || {};
    switch (mode) {
      case 'index': return d.index == null ? -1 : d.index;
      case 'per_1k': return d.per_1k == null ? -1 : d.per_1k;
      case 'per_dollar': return d.per_dollar == null ? -1 : d.per_dollar;
      case 'tps': return d.tps == null ? -1 : d.tps;
      case 'tokens': return d.out_tokens == null ? -Infinity : -d.out_tokens;
      case 'cheap': return m.price_out == null ? -Infinity : -m.price_out;
      case 'new': return Date.parse(m.released || '') || 0;
      default: return d.score == null ? -1 : d.score;
    }
  }
  function hasScore(key, m) {
    if (!m[key]) return false;
    return key === 'speed' ? m[key].tps != null : key === 'value' ? m[key].index != null : m[key].score != null;
  }
  function sorted(key) {
    var mode = activeSort(key), pool = B.models.filter(inScope);
    var ok = pool.filter(function (m) { return hasScore(key, m); });
    ok.sort(function (a, b) { return sortVal(key, mode, b) - sortVal(key, mode, a); });
    var rest = pool.filter(function (m) { return ok.indexOf(m) < 0; });
    return { ok: ok, rest: rest, n: pool.length, mode: mode };
  }

  function who(m, sub) {
    return '<img src="' + m.icon + '" alt=""><div class="who"><div class="n"><span class="nm">' + esc(m.name) + '</span>' +
      (isFresh(m) ? '<span class="badge-new">NEW</span>' : '') + '</div><div class="l">' + esc(sub || (m.lab + ' · released ' + m.released)) + '</div></div>';
  }
  function notice(r) {
    return r.rest.length ? '<p class="notice">' + r.rest.length + ' of ' + r.n + ' models ' + (r.rest.length === 1 ? 'has' : 'have') + ' no score here: ' +
      r.rest.map(function (m) { return esc(m.name); }).join(', ') + '. They are listed at the end with the reason.</p>' : '';
  }
  function brief(s) {
    var i = s.indexOf('. '), b = i > 0 ? s.slice(0, i + 1) : s;
    return b.length > 180 ? b.slice(0, 177).replace(/\s+\S*$/, '') + '…' : b;
  }
  function head(t) {
    var order = ORDER.indexOf(state.tab) + 1;
    return '<header class="hero"><p class="eyebrow">Test ' + order + ' of ' + ORDER.length + ' · ' + esc(t.title) + '</p><h1>' + t.q + '</h1><p class="lede">' + t.lede + '</p>' +
      '<div class="howwrap"><p class="howbrief">' + brief(t.how) + '</p>' +
      '<details class="how"><summary>How this is scored</summary><p>' + t.how + '</p>' +
      (B.judge_note ? '<p>' + B.judge_note + '</p>' : '') + '</details></div></header>';
  }

  function scopedModels() { return state.tab === 'speedlab' && window.SPEEDLAB ? window.SPEEDLAB.models : B.models; }
  function labCounts(list) {
    var c = {};
    (list || B.models).forEach(function (m) { c[m.lab] = (c[m.lab] || 0) + 1; });
    return Object.keys(c).sort(function (a, b) { return c[b] - c[a] || a.localeCompare(b); }).map(function (k) { return [k, c[k]]; });
  }
  function picker(list) {
    var labs = labCounts(list), n = state.labs.length;
    var h = '<div class="picker">' +
      '<button class="picker-btn" id="pickerBtn" aria-expanded="false" aria-controls="pickerPanel">' +
      '<svg class="funnel" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12l-4.6 5.2V13L6.6 11.6V8.2L2 3z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>' +
      (n ? n + ' selected' : 'All models') +
      ' <small>' + list.length + '</small></button><div class="panel" id="pickerPanel" role="group" aria-label="Filter by lab">' +
      '<div class="mini"><button data-pick="all">Select all</button><button data-pick="none">Clear</button></div><div class="sep"></div>';
    labs.forEach(function (x) {
      h += '<label class="row"><input type="checkbox" data-lab="' + esc(x[0]) + '"' + (state.labs.indexOf(x[0]) >= 0 ? ' checked' : '') + '> ' +
        esc(x[0]) + ' <span>' + x[1] + '</span></label>';
    });
    return h + '</div></div>';
  }
  function toolbar(r) {
    var h = '<div class="toolbar">' + picker(B.models) +
      '<span class="sep-v"></span><span class="grp-label">Sort</span><div class="seg" role="group" aria-label="Sort">';
    SORTS[state.tab].forEach(function (s) {
      h += '<button data-sort="' + s[0] + '" aria-pressed="' + (r.mode === s[0]) + '">' + s[1] + '</button>';
    });
    return h + '</div></div>';
  }

  function crit(d) {
    if (!d.criteria) return '';
    var max = d.scale || 10;
    return '<div class="crit">' + Object.keys(d.criteria).map(function (k) {
      var f = d.criteria[k] / max;
      var lvl = f >= 0.95 ? 'hi' : f < 0.55 ? 'lo' : 'mid';
      return '<span class="c-' + lvl + '">' + k + ' <b>' + d.criteria[k] + '</b><small>/' + max + '</small></span>';
    }).join('') + '</div>';
  }
  function why(d) {
    if (!d.rationale || !Object.keys(d.rationale).length) return '';
    var rows = Object.keys(d.rationale).map(function (k) { return '<li><b>' + k + '</b> ' + esc(d.rationale[k]) + '</li>'; }).join('');
    var vs = d.verdict ? Object.keys(d.verdict).map(function (j) { return '<p class="v"><b>' + esc(j) + ':</b> ' + esc(d.verdict[j]) + '</p>'; }).join('') : '';
    return '<details class="p"><summary>Why it scored this way</summary><ul class="why">' + rows + '</ul>' + vs + '</details>';
  }
  function note(d) {
    var n = d.notes && d.notes[Object.keys(d.notes)[0]];
    return n ? '<div class="note">Judge: ' + esc(n) + '</div>' : '';
  }
  function gauge(d) {
    var v = d.score == null ? 0 : Math.max(0, Math.min(100, d.score));
    return '<div class="score"><div class="val">' + (d.score == null ? '–' : d.score) + '<small>/100</small></div>' +
      '<div class="gauge" title="' + v + ' of 100"><i style="width:' + v + '%"></i></div></div>';
  }

  function cardAlpaca(m, d, i) {
    var src = 'out/alpaca/' + m.id + '.html';
    return '<article class="card"><div class="top">' + who(m) + '<span class="rank">#' + (i + 1) + '</span></div>' +
      '<div class="frame"><img class="poster" src="img/alpaca/' + m.id + '.jpg" loading="lazy" decoding="async" alt="">' +
      '<iframe data-src="' + src + '" sandbox="allow-scripts" title="' + esc(m.name) + ' alpaca"></iframe>' +
      '<span class="live">LIVE</span>' +
      '<button data-open="' + src + '" data-name="' + esc(m.name) + '" aria-label="Open ' + esc(m.name) + ' output"></button><span class="hint">Open live</span></div>' +
      gauge(d) + '<div class="meta">' + crit(d) + why(d) + note(d) +
      '<div class="stats">' + num(d.out_tokens) + ' tok · <span class="cost">' + money(d.cost) + '</span> · ' + d.seconds + 's' +
      (d.motion != null ? ' · motion ' + d.motion_changed + '%' : '') + '</div></div></article>';
  }
  function cardDesign(m, d, i) {
    var src = 'out/design/' + m.id + '.html';
    return '<article class="card"><div class="top">' + who(m) + '<span class="rank">#' + (i + 1) + '</span></div>' +
      '<div class="frame"><img src="img/design/thumb/' + m.id + '.jpg" loading="lazy" decoding="async" width="760" height="428" alt="' + esc(m.name) + ' landing page">' +
      '<button data-open="' + src + '" data-name="' + esc(m.name) + '" aria-label="Open ' + esc(m.name) + ' output"></button><span class="hint">Open live</span></div>' +
      gauge(d) + '<div class="meta">' + crit(d) + why(d) + note(d) +
      '<div class="stats">' + num(d.out_tokens) + ' tok · <span class="cost">' + money(d.cost) + '</span> · ' + d.seconds + 's' +
      (d.setting ? ' · ' + d.setting.replace('reasoning_effort=', 'reasoning ') : '') + '</div></div></article>';
  }
  function cardRecreate(m, d, i) {
    return '<article class="card"><div class="top">' + who(m) + '<span class="rank">#' + (i + 1) + '</span></div>' +
      '<div class="pair"><figure><img src="img/source-thumb.jpg" loading="lazy" alt="Original"><figcaption>Original</figcaption></figure>' +
      '<figure><img src="img/recon/thumb/' + m.id + '.jpg" loading="lazy" alt="Recreation by ' + esc(m.name) + '"><figcaption>Model</figcaption></figure></div>' +
      gauge(d) + '<div class="meta">' + crit(d) + note(d) + '<details class="p"><summary>Prompt the model wrote</summary><p>' + esc(d.prompt) + '</p></details></div></article>';
  }
  function failCard(m, d) {
    return '<article class="card"><div class="top">' + who(m) + '</div><div class="frame fail">' +
      esc(d && d.status === 'unscored' ? 'Produced output, but it was not scored.' : (d && d.error || 'No result.')) + '</div></article>';
  }
  function cardFor(key, m, d, i) {
    return key === 'alpaca' ? cardAlpaca(m, d, i) : key === 'design' ? cardDesign(m, d, i) : cardRecreate(m, d, i);
  }

  function shell(key) {
    var r = sorted(key);
    var h = head(TABS[key]) + toolbar(r);
    if (key === 'recreate') {
      h += '<section class="source"><img src="img/source.jpg" loading="lazy" alt="Original: a neon city rising from desert dunes at dusk">' +
        '<div><h2>The original</h2><p>A neon city rising out of desert dunes at dusk: three towers, a red-cloaked traveller with an alpaca, a neon cactus by a turquoise pool, a monorail, a crescent moon. Every model below saw only this picture.</p></div></section>';
    }
    return h + '<p class="shown" id="shown"></p><div class="grid" id="grid"></div>' + notice(r) + '<div class="more-wrap" id="morewrap"></div>';
  }

  function appendPage(count) {
    var key = state.tab, r = sorted(key), grid = document.getElementById('grid');
    if (!grid) return;
    var slice = r.ok.slice(state.shown, state.shown + (count || PAGE));
    if (state.shown === 0 && r.ok.length === 0) {
      grid.innerHTML = '<p class="empty">Nothing matches this filter.</p>';
    } else {
      grid.insertAdjacentHTML('beforeend', slice.map(function (m, i) { return cardFor(key, m, m[key], state.shown + i); }).join(''));
    }
    state.shown += slice.length;
    if (state.shown >= r.ok.length && r.rest.length) {
      grid.insertAdjacentHTML('beforeend', r.rest.map(function (m) { return failCard(m, m[key]); }).join(''));
    }
    var shown = document.getElementById('shown');
    if (shown) {
      shown.textContent = 'Showing ' + Math.min(state.shown, r.ok.length) + ' of ' + r.ok.length + ' scored' +
        (r.rest.length ? ' · ' + r.rest.length + ' without a score' : '');
    }
    var wrap = document.getElementById('morewrap'), left = r.ok.length - state.shown;
    if (wrap) wrap.innerHTML = left > 0 ? '<button class="more" id="moreBtn">Show ' + Math.min(PAGE, left) + ' more <small>' + left + ' left</small></button>' +
      (left > PAGE ? '<button class="more ghost" id="allBtn">Show all ' + r.ok.length + '</button>' : '') : '';
    fit(); lazyFrames();
  }

  function show(tab) {
    if (!TABS[tab]) tab = 'alpaca';
    state.tab = tab; state.shown = 0;
    document.querySelectorAll('.tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === tab); });
    document.title = TABS[tab].title + ' · BenchmarkViv';
    unmountAll();
    if (tab === 'alpaca' || tab === 'design' || tab === 'recreate') {
      main.innerHTML = shell(tab);
      appendPage();
    } else if (tab === 'speedlab') {
      main.innerHTML = speedLab();
    } else {
      main.innerHTML = tab === 'speed' ? speed() : value();
    }
    syncHash();
  }

  function table(key, field, cols, rowFn, barCls, unit) {
    var r = sorted(key), max = r.ok.length ? r.ok[0][key][field] : 1;
    var h = head(TABS[key]) + toolbar(r) + '<p class="lede" style="font-size:12px">Click a column heading to sort; click again to reverse.</p>' +
      '<div class="scroll"><table class="tbl"><thead><tr>' +
      '<th class="sortable" data-col="0">#</th><th class="sortable" data-col="1">Model</th><th class="sortable" data-col="2">' + unit + '</th>' +
      cols.map(function (c, i) { return '<th class="sortable" data-col="' + (i + 3) + '">' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    r.ok.forEach(function (m, i) {
      var d = m[key];
      h += '<tr><td class="num">' + (i + 1) + '</td><td>' + who(m) + '</td>' +
        '<td><div class="bar ' + barCls + '"><i style="width:' + Math.max(3, d[field] / max * 100) + '%"></i><b>' + d[field] + '</b></div></td>' + rowFn(m, d) + '</tr>';
    });
    r.rest.forEach(function (m) {
      h += '<tr><td class="num">–</td><td>' + who(m) + '</td><td colspan="' + (cols.length + 1) + '">' + esc(m[key].error || 'No result.') + '</td></tr>';
    });
    return h + '</tbody></table></div>' + notice(r);
  }
  function speed() {
    return table('speed', 'tps', ['Range (3 runs)', 'Time to first word', 'Total time', 'Output price / 1M'], function (m, d) {
      return '<td class="num">' + d.tps_min + ' – ' + d.tps_max + (d.runs < 3 ? ' (' + d.runs + ' runs)' : '') + '</td><td class="num">' + d.ttft + 's</td><td class="num">' + d.seconds + 's</td><td class="num cost">$' + m.price_out + '</td>';
    }, '', 'Tokens / second');
  }
  function value() {
    return table('value', 'per_1k', ['Correct', 'Each Q', 'Tokens / answer', '$ / answer', 'Per $1', 'Index'], function (m, d) {
      return '<td class="num">' + d.correct + ' / ' + d.total + '</td><td><div class="dots">' + d.per_q.map(function (q) { return '<i class="' + (q ? 'ok' : '') + '"></i>'; }).join('') +
        '</div></td><td class="num">' + num(Math.round(d.out_tokens / d.correct)) + '</td><td class="num cost">$' + d.per_correct_cost.toFixed(5) + '</td><td class="num">' + num(d.per_dollar) + '</td>' +
        '<td class="num"><strong>' + d.index.toFixed(1) + '</strong><small class="idx">#' + d.index_rank + ' of ' + B.models.length + '</small></td>';
    }, 'v', 'Correct per 1,000 tokens') +
      '<p class="valuenote"><strong>Token thrift and money thrift are different things.</strong> A model that spends 35 output tokens per correct answer is 20 times more parsimonious than one that spends 716, but if its output costs four times more per million tokens the dollar lead is much smaller. The index is the geometric mean of correct answers per 1,000 tokens and correct answers per dollar, each scaled so the best model scores 100.</p>';
  }

  function slCtx(v) {
    if (v == null) return '—';
    if (v >= 1000000) return (Math.round(v / 10000) / 100) + 'M';
    return Math.round(v / 1000) + 'K';
  }
  function slRuns(m, metric) {
    var unit = metric === 'tps' ? ' tok/s' : 's';
    var dgt = metric === 'tps' ? 1 : 2;
    var t = (m[metric + '_n'] || 1) + ' runs';
    if (metric === 'ttft' && m.ttft_sweeps) {
      var sw = m.ttft_sweeps.filter(function (v) { return v != null; });
      if (sw.length > 1) t += ' · sweep medians ' + sw.map(function (v) { return v.toFixed(2) + 's'; }).join(' / ');
    }
    if (m[metric + '_min'] != null && m[metric + '_max'] != null) {
      t += ' · range ' + m[metric + '_min'].toFixed(dgt) + '–' + m[metric + '_max'].toFixed(dgt) + unit;
    }
    return t;
  }
  function slTiles(S) {
    var ok = S.models.filter(function (m) { return m.status === 'ok' && m.ttft != null; });
    function pick(field, wantMax) {
      var best = null;
      ok.forEach(function (m) {
        var v = m[field];
        if (v == null) return;
        if (!best || (wantMax ? v > best[field] : v < best[field])) best = m;
      });
      return best;
    }
    var tiles = [], t;
    t = pick('ttft'); if (t) tiles.push(['Quickest first token', t.ttft.toFixed(2) + 's', t.name]);
    t = pick('first_word'); if (t) tiles.push(['Quickest first word', t.first_word.toFixed(2) + 's', t.name]);
    t = pick('tps', true); if (t) tiles.push(['Fastest stream', t.tps + ' tok/s', t.name]);
    t = pick('prefill_s'); if (t) tiles.push(['Quickest on a 4k prompt', t.prefill_s.toFixed(2) + 's', t.name]);
    t = pick('first_word', true); if (t) tiles.push(['Longest wait for a word', t.first_word.toFixed(1) + 's', t.name]);
    return '<div class="hl">' + tiles.map(function (x) {
      return '<div class="hl-card"><span class="hl-k">' + esc(x[0]) + '</span><b class="hl-v">' + esc(x[1]) + '</b><span class="hl-n">' + esc(x[2]) + '</span></div>';
    }).join('') + '</div>';
  }
  function speedLab() {
    var S = window.SPEEDLAB;
    if (!S) return head(TABS.speedlab) + '<p class="empty">Speed lab data has not been built yet.</p>';
    var pool = S.models.filter(inScope);
    var ok = pool.filter(function (m) { return m.status === 'ok' && m.ttft != null; });
    var rest = pool.filter(function (m) { return !(m.status === 'ok' && m.ttft != null); });
    ok.sort(function (a, b) { return a.ttft - b.ttft; });
    var maxTtft = Math.max.apply(null, ok.map(function (m) { return m.ttft; }).concat([0.01]));
    var maxTps = Math.max.apply(null, ok.map(function (m) { return m.tps || 0; }).concat([1]));
    var h = head(TABS.speedlab) + slTiles(S) +
      '<div class="toolbar">' + picker(S.models) + '<span class="count">' + ok.length + ' of ' + S.models.length +
      ' models · default order: quickest first token</span></div>' +
      '<p class="lede" style="font-size:12px">Click a column heading to sort; click again to reverse.</p>' +
      '<div class="scroll"><table class="tbl sl"><thead><tr>' +
      '<th class="sortable" data-col="0">#</th><th class="sortable" data-col="1">Model</th>' +
      '<th class="sortable" data-col="2" data-dir="asc" aria-sort="ascending">First token</th><th class="sortable" data-col="3">First word</th>' +
      '<th class="sortable" data-col="4">Tokens/s</th><th class="sortable" data-col="5">120-word answer</th>' +
      '<th class="sortable" data-col="6">4k prompt</th><th class="sortable" data-col="7">Context</th>' +
      '<th class="sortable" data-col="8">$/1M out</th></tr></thead><tbody>';
    ok.forEach(function (m, i) {
      var sub = m.lab + ' · ' + (m.reasoning ? (m.effort ? 'reasoning ' + m.effort + ' by default' : 'reasoning on') : 'no reasoning');
      h += '<tr><td class="num">' + (i + 1) + '</td><td>' + who(m, sub) + '</td>' +
        '<td title="' + esc(slRuns(m, 'ttft')) + '"><div class="bar" title="bar length scales with the square root of the time"><i style="width:' + Math.max(3, Math.sqrt(m.ttft / maxTtft) * 100) + '%"></i><b>' + m.ttft.toFixed(2) + 's</b></div></td>' +
        '<td class="num">' + (m.first_word == null ? '—' : m.first_word.toFixed(2) + 's') + '</td>' +
        '<td' + (m.tps == null ? '' : ' title="' + esc(slRuns(m, 'tps')) + '"') + '>' + (m.tps == null ? '—' : '<div class="bar"><i style="width:' + Math.max(3, m.tps / maxTps * 100) + '%"></i><b>' + m.tps + '</b></div>') + '</td>' +
        '<td class="num">' + (m.answer_s == null ? '—' : m.answer_s.toFixed(1) + 's') + '</td>' +
        '<td class="num">' + (m.prefill_s == null ? '<span title="' + esc(m.prefill_error || 'no result') + '">—</span>' : m.prefill_s.toFixed(2) + 's' + (m.prefill_tps ? '<small class="idx">' + num(m.prefill_tps) + ' tok/s</small>' : '')) + '</td>' +
        '<td class="num">' + slCtx(m.context) + '</td>' +
        '<td class="num cost">$' + m.price_out + '</td></tr>';
    });
    rest.forEach(function (m) {
      h += '<tr><td class="num">–</td><td>' + who(m) + '</td><td colspan="7">' + esc(m.error || 'No result.') + '</td></tr>';
    });
    h += '</tbody></table></div>';
    if (!ok.length && !rest.length) h += '<p class="empty">Nothing matches this filter.</p>';
    if (rest.length) h += '<p class="notice">' + rest.length + ' of ' + S.models.length + ' models produced no usable result: ' +
      rest.map(function (m) { return esc(m.name); }).join(', ') + '. They are listed at the end of the table with the reason.</p>';
    return h;
  }

  var frameObserver = null, visibleFrames = [];

  function frameOf(f) { return f && f.closest ? f.closest('.frame') : null; }
  function evictFrame(f) {
    if (!f) return;
    if (f.getAttribute('src')) f.removeAttribute('src');
    f.classList.remove('ready');
    var fr = frameOf(f);
    if (fr) fr.classList.remove('is-live');
  }
  function mountFrame(f) {
    if (!f || f.getAttribute('src')) return;
    f.addEventListener('load', function () { f.classList.add('ready'); }, { once: true });
    f.src = f.dataset.src;
    var fr = frameOf(f);
    if (fr) fr.classList.add('is-live');
  }
  function unmountAll() {
    if (frameObserver) { frameObserver.disconnect(); frameObserver = null; }
    visibleFrames = [];
    document.querySelectorAll('.frame iframe').forEach(evictFrame);
  }
  function syncFrames() {
    // keep at most MAX_LIVE documents alive: the frames nearest the viewport centre win,
    // every other one drops back to its poster and can be re-mounted when it scrolls in again
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var keep = visibleFrames.slice().sort(function (a, b) {
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      return Math.abs(ra.top + ra.height / 2 - vh / 2) - Math.abs(rb.top + rb.height / 2 - vh / 2);
    }).slice(0, MAX_LIVE).map(function (el) { return el.querySelector('iframe[data-src]'); }).filter(Boolean);
    document.querySelectorAll('.frame iframe[data-src]').forEach(function (f) {
      if (keep.indexOf(f) < 0) evictFrame(f);
    });
    keep.forEach(mountFrame);
  }
  function lazyFrames() {
    if (frameObserver) frameObserver.disconnect();
    visibleFrames = [];
    var frames = document.querySelectorAll('.frame');
    if (!('IntersectionObserver' in window)) { frames.forEach(function (el) { mountFrame(el.querySelector('iframe[data-src]')); }); return; }
    frameObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var i = visibleFrames.indexOf(en.target);
        if (en.isIntersecting) { if (i < 0) visibleFrames.push(en.target); }
        else if (i >= 0) visibleFrames.splice(i, 1);
      });
      syncFrames();
    }, { rootMargin: '80px 0px' });
    frames.forEach(function (el) { frameObserver.observe(el); });
  }
  function fit() {
    document.querySelectorAll('.frame iframe').forEach(function (f) {
      var w = f.parentNode.clientWidth || 0;
      if (w) f.style.transform = 'scale(' + w / 1280 + ')';
    });
  }

  var modal = document.getElementById('modal'), frame = document.getElementById('modal-frame');
  function close() { modal.hidden = true; frame.removeAttribute('src'); }

  function syncHash() {
    var p = [];
    if (state.labs.length) p.push('labs=' + encodeURIComponent(state.labs.join(',')));
    if (state.q) p.push('q=' + encodeURIComponent(state.q));
    if (state.sort) p.push('sort=' + state.sort);
    var h = '#' + state.tab + (p.length ? '?' + p.join('&') : '');
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  function readHash() {
    var raw = location.hash.slice(1), i = raw.indexOf('?');
    var tab = i < 0 ? raw : raw.slice(0, i), qs = i < 0 ? '' : raw.slice(i + 1);
    var params = new URLSearchParams(qs);
    state.labs = (params.get('labs') || '').split(',').filter(Boolean);
    state.q = params.get('q') || '';
    state.sort = params.get('sort');
    return tab || 'alpaca';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab]');
    if (t) {
      var qs = location.hash.indexOf('?') > 0 ? location.hash.slice(location.hash.indexOf('?')) : '';
      location.hash = '#' + t.dataset.tab + qs;
      return;
    }
    var pick = e.target.closest('[data-pick]');
    if (pick) {
      state.labs = pick.dataset.pick === 'all' ? labCounts(scopedModels()).map(function (x) { return x[0]; }) : [];
      show(state.tab); return;
    }
    var lab = e.target.closest('input[data-lab]');
    if (lab) {
      var name = lab.dataset.lab, at = state.labs.indexOf(name);
      if (lab.checked && at < 0) state.labs.push(name);
      if (!lab.checked && at >= 0) state.labs.splice(at, 1);
      show(state.tab); return;
    }
    var srt = e.target.closest('[data-sort]');
    if (srt) { state.sort = srt.dataset.sort; show(state.tab); return; }

    var btn = e.target.closest('#pickerBtn');
    if (btn) {
      var panel = document.getElementById('pickerPanel');
      btn.setAttribute('aria-expanded', panel.classList.toggle('open'));
      return;
    }
    if (!e.target.closest('.picker')) {
      var p = document.getElementById('pickerPanel');
      if (p) { p.classList.remove('open'); var b = document.getElementById('pickerBtn'); if (b) b.setAttribute('aria-expanded', 'false'); }
    }
    if (e.target.closest('#moreBtn')) { appendPage(); return; }
    if (e.target.closest('#allBtn')) { appendPage(1e4); return; }

    var o = e.target.closest('[data-open]');
    if (o) {
      frame.src = o.dataset.open; modal.hidden = false;
      document.getElementById('modal-title').textContent = o.dataset.name;
      document.getElementById('modal-open').href = o.dataset.open;
    }
    if (e.target.id === 'modal-close' || e.target === modal) close();
  });

  var search = document.getElementById('q');
  if (search) {
    search.addEventListener('input', function () {
      state.q = search.value.trim();
      clearTimeout(search._t);
      search._t = setTimeout(function () { show(state.tab); }, 160);
    });
  }

  function sortKey(td) {
    var dots = td.querySelectorAll('.dots .ok').length;
    if (dots) return dots;
    var t = (td.innerText || '').trim().split('\n')[0].replace(/[$,]/g, '');
    var m = t.match(/-?\d+(?:\.\d+)?/);
    var rest = t.replace(/-?\d+(?:\.\d+)?/g, '').replace(/[s%x]/g, '').trim();
    if (m && !/[A-Za-z]/.test(rest)) return parseFloat(m[0]);
    return t.toLowerCase();
  }
  document.addEventListener('click', function (e) {
    var th = e.target.closest('th.sortable');
    if (!th) return;
    var table = th.closest('table'), tb = table.tBodies[0];
    if (!tb) return;
    var col = Number(th.dataset.col);
    var rows = Array.prototype.slice.call(tb.rows);
    var good = rows.filter(function (r) { return r.cells.length > 2; });
    var bad = rows.filter(function (r) { return r.cells.length <= 2; });
    var numeric = good.length && good.every(function (r) { return typeof sortKey(r.cells[col]) === 'number'; });
    var dir = th.dataset.dir === 'desc' ? 1 : th.dataset.dir === 'asc' ? -1 : (numeric ? -1 : 1);
    table.querySelectorAll('th.sortable').forEach(function (h) { if (h !== th) { h.removeAttribute('data-dir'); h.removeAttribute('aria-sort'); } });
    th.dataset.dir = dir === 1 ? 'asc' : 'desc';
    th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
    good.sort(function (a, b) {
      var x = sortKey(a.cells[col]), y = sortKey(b.cells[col]);
      if (typeof x === 'string' || typeof y === 'string') return dir * String(x).localeCompare(String(y));
      return dir * (x - y);
    });
    good.concat(bad).forEach(function (r) { tb.appendChild(r); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      close();
      var p = document.getElementById('pickerPanel');
      if (p) p.classList.remove('open');
    }
  });
  window.addEventListener('hashchange', function () {
    var tab = readHash();
    if (search) search.value = state.q;
    show(tab);
    window.scrollTo(0, 0);
  });
  window.addEventListener('resize', fit);

  document.getElementById('foot').textContent = 'Run ' + B.generated + ' through the Venice API. One scored attempt per model per test, nothing cherry-picked. Contestant calls cost $' + B.contestant_spend + '.' + (B.run_note ? ' ' + B.run_note : '');

  var hdr = document.querySelector('.hdr');
  function setHeaderVar() { if (hdr) document.documentElement.style.setProperty('--hh', hdr.offsetHeight + 'px'); }
  window.addEventListener('resize', setHeaderVar);
  setHeaderVar();

  var first = readHash();
  if (search) search.value = state.q;
  show(first);
})();
