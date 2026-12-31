// Galeria źródeł: miniatury skanów w panelu osoby + powiększenie z oryginałem i tłumaczeniem.
// Dane: window.ZRODLA z zrodla/opisy.js. Wywoływane z index.html: pokazZrodla(id, box).
(function () {
  var BASE = 'zrodla/';
  var dlg, img, tytul, opisz, oryg, tlum, link, skan, lista = [], idx = 0;

  function mk(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function zbudujOkno() {
    dlg = mk('dialog', 'zr-dlg');
    dlg.setAttribute('aria-label', 'Podgląd źródła');
    var zamk = mk('button', 'zr-x', '×'); zamk.type = 'button'; zamk.title = 'Zamknij (Esc)';
    zamk.onclick = function () { dlg.close(); };
    var prev = mk('button', 'zr-nav zr-prev', '‹'); prev.type = 'button'; prev.title = 'Poprzednie';
    var next = mk('button', 'zr-nav zr-next', '›'); next.type = 'button'; next.title = 'Następne';
    prev.onclick = function () { otworz(idx - 1); };
    next.onclick = function () { otworz(idx + 1); };
    var obraz = mk('div', 'zr-obraz');
    link = mk('a'); link.target = '_blank'; link.rel = 'noopener'; link.title = 'Otwórz w pełnym rozmiarze';
    img = mk('img'); link.append(img); obraz.append(link, prev, next);
    var opis = mk('div', 'zr-opis');
    tytul = mk('h2'); opisz = mk('p', 'zr-tekst');
    var h1 = mk('h3', null, 'Oryginał'); oryg = mk('p', 'zr-tekst');
    var h2 = mk('h3', null, 'Tłumaczenie'); tlum = mk('p', 'zr-tekst');
    skan = mk('a', null, 'Otwórz skan w archiwum'); skan.target = '_blank'; skan.rel = 'noopener';
    opis.append(tytul, opisz, h1, oryg, h2, tlum, skan);
    dlg.append(zamk, obraz, opis);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') otworz(idx - 1);
      if (e.key === 'ArrowRight') otworz(idx + 1);
    });
    document.body.append(dlg);
  }

  function otworz(n) {
    if (!lista.length) return;
    idx = (n + lista.length) % lista.length;
    var z = lista[idx];
    if (!dlg) zbudujOkno();
    img.src = BASE + z.plik; img.alt = z.tytul || z.plik; link.href = BASE + z.plik;
    tytul.textContent = z.tytul || z.plik;
    opisz.textContent = z.opis || ''; opisz.hidden = !z.opis;
    oryg.textContent = z.oryginal || 'Brak transkrypcji.';
    tlum.textContent = z.tlumaczenie || 'Brak tłumaczenia.';
    oryg.previousSibling.hidden = oryg.hidden = !z.oryginal;
    tlum.previousSibling.hidden = tlum.hidden = !z.tlumaczenie;
    skan.hidden = !z.skan; if (z.skan) skan.href = z.skan;
    dlg.classList.toggle('zr-jeden', lista.length < 2);
    if (!dlg.open) dlg.showModal();
  }

  window.pokazZrodla = function (id, box) {
    var zr = (window.ZRODLA || {})[id];
    if (!zr || !zr.length) return;
    box.append(mk('p', 'g', 'Skany i zdjęcia'));
    var siatka = mk('div', 'zr-siatka');
    zr.forEach(function (z, n) {
      var b = mk('button', 'zr-min'); b.type = 'button'; b.title = z.tytul || z.plik;
      var i = mk('img'); i.src = BASE + z.plik; i.alt = z.tytul || z.plik; i.loading = 'lazy';
      b.append(i, mk('span', null, z.tytul || z.plik));
      b.onclick = function () { lista = zr; otworz(n); };
      siatka.append(b);
    });
    box.append(siatka);
  };
})();
