const LEVEL = { mudah: 'Mudah', sedang: 'Sedang', susah: 'Susah' };
const menu = document.getElementById('menu');
const isi = document.getElementById('isi');
const cari = document.getElementById('cari');

function el(tag, attrs = {}, ...anak) {
  const e = document.createElement(tag);
  Object.assign(e, attrs);
  e.append(...anak);
  return e;
}

function buatMenu() {
  for (const [id, nama] of Object.entries(TOPIK)) {
    const d = el('details', { id: 'm-' + id }, el('summary', {}, nama));
    for (const [lv, label] of Object.entries(LEVEL)) {
      d.append(el('a', { href: `#${id}/${lv}`, textContent: label }));
    }
    menu.append(d);
  }
}

function kartu(item) {
  const tombol = el('button', { className: 'salin', textContent: 'Salin' });
  tombol.onclick = async () => {
    try {
      await navigator.clipboard.writeText(item.kode);
      tombol.textContent = 'Tersalin';
    } catch (e) {
      tombol.textContent = 'Gagal';
    }
    setTimeout(() => (tombol.textContent = 'Salin'), 1500);
  };
  return el('article', { className: 'card' },
    el('h2', {},
      el('span', { className: 'badge ' + item.level, textContent: LEVEL[item.level] }),
      item.judul),
    el('p', { textContent: `${TOPIK[item.topik]} — ${item.ket}` }),
    el('div', { className: 'box' }, el('pre', { textContent: item.kode }), tombol));
}

function tampil() {
  const q = cari.value.trim().toLowerCase();
  const [topik, level] = location.hash.slice(1).split('/');
  isi.replaceChildren();
  menu.querySelectorAll('a').forEach(a => a.classList.toggle('aktif', a.hash === location.hash));

  if (q) {
    const kata = q.split(/\s+/);
    const hasil = DATA.filter(i => {
      const teks = `${TOPIK[i.topik]} ${i.judul} ${i.ket} ${i.kode}`.toLowerCase();
      return kata.every(k => teks.includes(k));
    });
    isi.append(el('h1', { textContent: `${hasil.length} hasil untuk "${q}"` }), ...hasil.map(kartu));
    return;
  }

  if (!TOPIK[topik]) {
    const grid = el('div', { className: 'grid' });
    for (const [id, nama] of Object.entries(TOPIK)) {
      const jumlah = DATA.filter(i => i.topik === id).length;
      grid.append(el('a', { className: 'card', href: `#${id}/mudah` },
        el('h2', { textContent: nama }), el('p', { textContent: jumlah + ' contoh' })));
    }
    isi.append(el('h1', { textContent: 'Pilih jenis tes' }), grid);
    return;
  }

  const lv = LEVEL[level] ? level : 'mudah';
  document.getElementById('m-' + topik).open = true;
  isi.append(el('h1', { textContent: `${TOPIK[topik]} · ${LEVEL[lv]}` }),
    ...DATA.filter(i => i.topik === topik && i.level === lv).map(kartu));
  scrollTo(0, 0);
}

buatMenu();
tampil();
addEventListener('hashchange', () => {
  cari.value = '';
  document.body.classList.remove('buka');
  tampil();
});
cari.addEventListener('input', tampil);
document.getElementById('toggle').onclick = () => document.body.classList.toggle('buka');
addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== cari) { e.preventDefault(); cari.focus(); }
});
