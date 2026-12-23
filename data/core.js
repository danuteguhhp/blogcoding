const TOPIK = {
  dasar: 'PHP Dasar',
  stringarray: 'String & Array',
  logika: 'Tes Logika',
  algoritma: 'Algoritma & Struktur Data',
  oop: 'OOP PHP',
  sql: 'Tes SQL',
  web: 'PHP Web (CRUD, Login, API)',
  laravel: 'Laravel',
  js: 'JavaScript',
  htmlcss: 'HTML & CSS',
  git: 'Git & Terminal'
};
const DATA = [];
function add(topik, level, judul, ket, kode) {
  DATA.push({ topik, level, judul, ket, kode: kode.replace(/^\n/, '').trimEnd() });
}
