add('web','mudah','Form GET/POST dan validasi','Satu file: form sekaligus prosesnya.',String.raw`
<?php
$error = $hasil = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nama = trim($_POST['nama'] ?? '');
    if ($nama === '') $error = 'Nama wajib diisi';
    else $hasil = 'Halo ' . htmlspecialchars($nama);   // cegah XSS
}
?>
<form method="post">
    <input type="text" name="nama" placeholder="Nama">
    <button type="submit">Kirim</button>
</form>
<p style="color:red"><?= $error ?></p>
<p><?= $hasil ?></p>
`);
add('web','mudah','Koneksi database (PDO)','Simpan sebagai koneksi.php.',String.raw`
<?php
// koneksi.php
$pdo = new PDO(
    'mysql:host=localhost;dbname=toko;charset=utf8mb4',
    'root',
    '',
    [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]
);

/* SQL tabelnya:
CREATE TABLE produk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    harga INT NOT NULL
);
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
*/
`);
add('web','sedang','CRUD lengkap satu file','Simpan sebagai index.php, butuh koneksi.php.',String.raw`
<?php
require 'koneksi.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id    = (int) ($_POST['id'] ?? 0);
    $nama  = trim($_POST['nama'] ?? '');
    $harga = (int) ($_POST['harga'] ?? 0);

    if (isset($_POST['hapus'])) {
        $pdo->prepare('DELETE FROM produk WHERE id = ?')->execute([$id]);
    } elseif ($nama !== '' && $id > 0) {
        $pdo->prepare('UPDATE produk SET nama = ?, harga = ? WHERE id = ?')
            ->execute([$nama, $harga, $id]);
    } elseif ($nama !== '') {
        $pdo->prepare('INSERT INTO produk (nama, harga) VALUES (?, ?)')
            ->execute([$nama, $harga]);
    }
    header('Location: index.php');
    exit;
}

$edit = ['id' => '', 'nama' => '', 'harga' => ''];
if (isset($_GET['edit'])) {
    $st = $pdo->prepare('SELECT * FROM produk WHERE id = ?');
    $st->execute([(int) $_GET['edit']]);
    $edit = $st->fetch() ?: $edit;
}

$cari = $_GET['cari'] ?? '';
$st = $pdo->prepare('SELECT * FROM produk WHERE nama LIKE ? ORDER BY id DESC');
$st->execute(["%$cari%"]);
$produk = $st->fetchAll();
?>
<form method="post">
    <input type="hidden" name="id" value="<?= $edit['id'] ?>">
    <input name="nama" placeholder="Nama" required value="<?= htmlspecialchars($edit['nama']) ?>">
    <input name="harga" type="number" placeholder="Harga" required value="<?= $edit['harga'] ?>">
    <button>Simpan</button>
</form>

<form>
    <input name="cari" placeholder="Cari" value="<?= htmlspecialchars($cari) ?>">
    <button>Cari</button>
</form>

<table border="1" cellpadding="6">
    <tr><th>No</th><th>Nama</th><th>Harga</th><th>Aksi</th></tr>
    <?php foreach ($produk as $i => $p): ?>
    <tr>
        <td><?= $i + 1 ?></td>
        <td><?= htmlspecialchars($p['nama']) ?></td>
        <td>Rp <?= number_format($p['harga'], 0, ',', '.') ?></td>
        <td>
            <a href="?edit=<?= $p['id'] ?>">Edit</a>
            <form method="post" style="display:inline" onsubmit="return confirm('Hapus?')">
                <input type="hidden" name="id" value="<?= $p['id'] ?>">
                <button name="hapus">Hapus</button>
            </form>
        </td>
    </tr>
    <?php endforeach; ?>
</table>
`);
add('web','sedang','Register, login, logout (session)','Password di-hash, bukan disimpan polos.',String.raw`
<?php
session_start();
require 'koneksi.php';

if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: login.php');
    exit;
}

$pesan = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $u = trim($_POST['username'] ?? '');
    $p = $_POST['password'] ?? '';
    $st = $pdo->prepare('SELECT * FROM users WHERE username = ?');
    $st->execute([$u]);
    $user = $st->fetch();

    if (isset($_POST['register'])) {
        if ($user || $u === '' || strlen($p) < 6) {
            $pesan = 'Username dipakai/kosong atau password < 6 karakter';
        } else {
            $pdo->prepare('INSERT INTO users (username, password) VALUES (?, ?)')
                ->execute([$u, password_hash($p, PASSWORD_DEFAULT)]);
            $pesan = 'Berhasil daftar';
        }
    } elseif ($user && password_verify($p, $user['password'])) {
        session_regenerate_id(true);
        $_SESSION['user'] = $user['username'];
        header('Location: login.php');
        exit;
    } else {
        $pesan = 'Username atau password salah';
    }
}
?>
<?php if (isset($_SESSION['user'])): ?>
    Halo <?= htmlspecialchars($_SESSION['user']) ?> | <a href="?logout">Logout</a>
<?php else: ?>
    <form method="post">
        <input name="username" placeholder="Username">
        <input name="password" type="password" placeholder="Password">
        <button name="login">Login</button>
        <button name="register">Daftar</button>
    </form>
    <p><?= $pesan ?></p>
<?php endif; ?>
`);
add('web','susah','Upload file yang aman','Cek ukuran dan tipe asli file.',String.raw`
<?php
if (!empty($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $f = $_FILES['foto'];
    $izin = ['image/jpeg' => 'jpg', 'image/png' => 'png'];
    $mime = mime_content_type($f['tmp_name']);

    if (!isset($izin[$mime]))              echo "Hanya JPG/PNG";
    elseif ($f['size'] > 2 * 1024 * 1024)  echo "Maksimal 2 MB";
    else {
        if (!is_dir('uploads')) mkdir('uploads');
        $nama = bin2hex(random_bytes(8)) . '.' . $izin[$mime];
        move_uploaded_file($f['tmp_name'], "uploads/$nama");
        echo "Berhasil: $nama";
    }
}
?>
<form method="post" enctype="multipart/form-data">
    <input type="file" name="foto">
    <button>Upload</button>
</form>
`);
add('web','susah','REST API JSON','Simpan sebagai api.php, butuh koneksi.php.',String.raw`
<?php
require 'koneksi.php';
header('Content-Type: application/json');

function respon($data, int $kode = 200): never {
    http_response_code($kode);
    echo json_encode($data);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$id     = (int) ($_GET['id'] ?? 0);
$body   = json_decode(file_get_contents('php://input'), true) ?? [];

if ($method === 'GET') {
    if ($id) {
        $st = $pdo->prepare('SELECT * FROM produk WHERE id = ?');
        $st->execute([$id]);
        $row = $st->fetch();
        $row ? respon($row) : respon(['pesan' => 'Tidak ditemukan'], 404);
    }
    respon($pdo->query('SELECT * FROM produk')->fetchAll());
}

if ($method === 'POST' || $method === 'PUT') {
    if (empty($body['nama']) || !isset($body['harga'])) respon(['pesan' => 'Data kurang'], 422);
    if ($method === 'POST') {
        $pdo->prepare('INSERT INTO produk (nama, harga) VALUES (?, ?)')
            ->execute([$body['nama'], $body['harga']]);
        respon(['id' => $pdo->lastInsertId()], 201);
    }
    $pdo->prepare('UPDATE produk SET nama = ?, harga = ? WHERE id = ?')
        ->execute([$body['nama'], $body['harga'], $id]);
    respon(['pesan' => 'Diperbarui']);
}

if ($method === 'DELETE') {
    $pdo->prepare('DELETE FROM produk WHERE id = ?')->execute([$id]);
    respon(['pesan' => 'Dihapus']);
}

respon(['pesan' => 'Method tidak diizinkan'], 405);
`);
add('web','susah','Konsumsi API (cURL) dan keamanan','Ambil data dari API luar.',String.raw`
<?php
$ch = curl_init('https://jsonplaceholder.typicode.com/users');
curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10]);
$res = curl_exec($ch);
if ($res === false) die(curl_error($ch));
foreach (json_decode($res, true) ?? [] as $u) echo $u['name'], "<br>";

// Ringkasan keamanan:
// SQL Injection -> prepared statement
// XSS           -> htmlspecialchars() saat output
// CSRF          -> token di session, cocokkan dengan hash_equals()
// Password      -> password_hash() & password_verify()
`);
