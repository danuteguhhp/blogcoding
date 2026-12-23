add('js','mudah','Dasar JavaScript dan DOM','Variabel, function, event.',`
const nama = 'Budi';
let angka = [1, 2, 3];
const kali = x => x * 2;
console.log(\`Halo \${nama}\`, angka.map(kali));

// HTML: <input id="in"><button id="btn">Klik</button><p id="out"></p>
document.getElementById('btn').addEventListener('click', () => {
  const v = document.getElementById('in').value.trim();
  document.getElementById('out').textContent = v || 'Kosong';
});
`);
add('js','sedang','Array method','map, filter, reduce, sort.',`
const data = [{ n: 'A', v: 80 }, { n: 'B', v: 60 }];
const lulus = data.filter(d => d.v >= 75);
const total = data.reduce((t, d) => t + d.v, 0);
const urut  = [...data].sort((a, b) => a.v - b.v);
const cari  = data.find(d => d.n === 'B');
const unik  = [...new Set([1, 1, 2])];
console.log(lulus, total, urut, cari, unik);
`);
add('js','susah','Fetch API, async/await, debounce','Ambil data dari server.',`
async function muat() {
  try {
    const res = await fetch('api.php');
    if (!res.ok) throw new Error(res.status);
    console.log(await res.json());
  } catch (e) {
    console.error(e);
  }
}

async function simpan(data) {
  await fetch('api.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

function debounce(fn, ms = 300) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}
`);
