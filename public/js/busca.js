/* Busca interna do Guia de Ventiladores: sem dependências, sem acento, com sinônimos e tolerância a erros. */
(function () {
  var INDEX = null, loading = null;
  var SIN = {
    ventilador: ['ventiladores', 'ventilacao'], ventiladores: ['ventilador'], climatizador: ['climatizadores', 'umidificador', 'evaporativo'],
    ar: ['ar condicionado', 'ar-condicionado'], 'ar condicionado': ['ar'], circulador: ['circulador de ar', 'turbo'],
    silencioso: ['silencio', 'baixo ruido', 'dormir', 'barulho'], barulho: ['ruido', 'barulhento', 'silencioso'], dormir: ['sono', 'noite', 'quarto'],
    limpar: ['limpeza', 'lavar', 'poeira'], limpeza: ['limpar'], poeira: ['sujo', 'limpar'],
    gasta: ['consumo', 'energia', 'luz', 'kwh'], consumo: ['energia', 'gasta'], energia: ['consumo', 'luz'],
    teto: ['ventilador de teto'], coluna: ['ventilador de coluna', 'pedestal'], mesa: ['ventilador de mesa'], parede: ['ventilador de parede'], torre: ['ventilador de torre'],
    liga: ['nao liga', 'nao funciona'], gira: ['nao gira', 'oscila', 'oscilacao', 'helice'], oscila: ['gira para os lados', 'oscilacao'],
    melhor: ['comparativo', 'qual comprar'], comparativo: ['melhor'], tamanho: ['cm', 'diametro'], bebe: ['quarto de bebe', 'crianca'],
    frio: ['gelado', 'mais frio', 'refrescar'], arno: ['marca'], mondial: ['marca'], ventisol: ['marca'], britania: ['marca'], mallory: ['marca'], wap: ['marca'], midea: ['marca']
  };
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function stem(w) { return w.length > 4 ? w.replace(/(oes|aes|ais|eis|es|s)$/, '') : w; }
  function lev1(a, b) { // distância de edição <= 1
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, diff = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++diff > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return diff + (a.length - i) + (b.length - j) <= 1;
  }
  function load() {
    if (INDEX) return Promise.resolve(INDEX);
    if (!loading) loading = fetch('/search.json').then(function (r) { return r.json(); }).then(function (d) {
      INDEX = d.map(function (x) { x._t = norm(x.t); x._s = norm(x.s); x._d = norm(x.d); x._w = (x._t + ' ' + x._s + ' ' + x._d).split(' ').map(stem); return x; });
      return INDEX;
    });
    return loading;
  }
  function expand(q) {
    var nq = norm(q), terms = nq.split(' ').filter(function (w) { return w.length > 1 && ['de', 'da', 'do', 'na', 'no', 'a', 'o', 'e', 'como', 'para', 'com', 'que', 'minha', 'meu', 'em'].indexOf(w) < 0; });
    var extra = [];
    Object.keys(SIN).forEach(function (k) { if ((' ' + nq + ' ').indexOf(' ' + k + ' ') >= 0) extra = extra.concat(SIN[k]); });
    return { nq: nq, terms: terms, extra: norm(extra.join(' ')).split(' ').filter(Boolean) };
  }
  function search(q, limit) {
    var e = expand(q); if (!e.terms.length) return [];
    var res = INDEX.map(function (x) {
      var sc = 0, hits = 0;
      e.terms.forEach(function (t) {
        var st = stem(t), hit = false;
        if (x._t.indexOf(t) >= 0) { sc += 6; hit = true; }
        if (x._s.indexOf(t) >= 0) { sc += 4; hit = true; }
        if (x._d.indexOf(t) >= 0) { sc += 1.5; hit = true; }
        if (!hit) {
          for (var i = 0; i < x._w.length; i++) {
            var w = x._w[i];
            if (w === st || (st.length >= 4 && w.indexOf(st) === 0)) { sc += 2.5; hit = true; break; }
            if (st.length >= 5 && lev1(w, st)) { sc += 1.5; hit = true; break; }
          }
        }
        if (hit) hits++;
      });
      e.extra.forEach(function (t) { if (t.length > 2 && (x._t.indexOf(t) >= 0 || x._s.indexOf(t) >= 0)) sc += 1.5; });
      if (e.nq.length > 3 && x._t.indexOf(e.nq) >= 0) sc += 8;
      if (hits < Math.ceil(e.terms.length * 0.6) && sc < 6) sc = 0;
      return { x: x, sc: sc ? sc + x.p / 50 : 0 };
    }).filter(function (r) { return r.sc > 0; }).sort(function (a, b) { return b.sc - a.sc; });
    return res.slice(0, limit || 50).map(function (r) { return r.x; });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  window.GPBusca = { load: load, search: search, esc: esc };

  function bind(form) {
    var input = form.querySelector('input'), box = form.querySelector('.ac'), active = -1, t;
    function render(list, q) {
      if (!q || q.length < 2) { box.classList.remove('show'); return; }
      var html = list.slice(0, 6).map(function (x) { return '<a role="option" href="' + x.u + '"><span class="t">' + esc(x.k) + '</span><span>' + esc(x.t) + '</span></a>'; }).join('');
      html += list.length ? '<a class="all" href="/busca/?q=' + encodeURIComponent(q) + '">Ver todos os resultados</a>' : '<a class="all" href="/busca/?q=' + encodeURIComponent(q) + '">Nenhuma sugestão. Buscar mesmo assim →</a>';
      box.innerHTML = html; box.classList.add('show'); active = -1;
    }
    input.addEventListener('focus', load, { once: true });
    input.addEventListener('input', function () {
      clearTimeout(t); var q = input.value.trim();
      t = setTimeout(function () { load().then(function () { render(search(q, 8), q); }); }, 90);
    });
    input.addEventListener('keydown', function (ev) {
      var items = box.querySelectorAll('a'); if (!box.classList.contains('show') || !items.length) return;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault(); active = (active + (ev.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function (a, i) { a.classList.toggle('active', i === active); });
      } else if (ev.key === 'Enter' && active >= 0) { ev.preventDefault(); location.href = items[active].href; }
      else if (ev.key === 'Escape') box.classList.remove('show');
    });
    document.addEventListener('click', function (ev) { if (!form.contains(ev.target)) box.classList.remove('show'); });
  }
  function init() { document.querySelectorAll('form[data-search]').forEach(bind); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
