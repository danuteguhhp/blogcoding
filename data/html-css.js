add('htmlcss','mudah','Kerangka HTML, form, tabel','Template awal.',`
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Judul</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <form method="post">
    <input type="text" name="nama" required>
    <input type="email" name="email">
    <select name="jk"><option>L</option><option>P</option></select>
    <textarea name="alamat"></textarea>
    <button type="submit">Simpan</button>
  </form>
  <table>
    <thead><tr><th>Nama</th></tr></thead>
    <tbody><tr><td>Budi</td></tr></tbody>
  </table>
</body>
</html>
`);
add('htmlcss','sedang','Flexbox, Grid, responsif','Layout yang sering diminta.',`
.tengah { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
.navbar { display: flex; justify-content: space-between; gap: 16px; }
.grid   { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }

@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; }
}

* { box-sizing: border-box; margin: 0; padding: 0; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #ccc; padding: 8px; }
`);
add('htmlcss','susah','Bootstrap 5 via CDN','Cara cepat membuat tampilan rapi.',`
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>

<div class="container py-4">
  <div class="row g-3">
    <div class="col-md-4">
      <div class="card"><div class="card-body">Kartu</div></div>
    </div>
  </div>
  <table class="table table-striped table-bordered mt-3"></table>
  <input class="form-control mb-2">
  <button class="btn btn-primary">Simpan</button>
</div>
`);
