add('dasar','mudah','Variabel, tipe data, input & output','Dasar yang hampir selalu dipakai.',String.raw`
<?php
$nama = "Budi";          // string
$umur = 22;              // integer
$tinggi = 170.5;         // float
$aktif = true;           // boolean
const PAJAK = 0.11;      // konstanta

echo "Nama: $nama, umur $umur" . PHP_EOL;
printf("Tinggi %.1f cm\n", $tinggi);
var_dump($aktif);

// Input dari terminal:  $x = trim(fgets(STDIN));
// Banyak angka satu baris:
// $angka = array_map('intval', explode(' ', trim(fgets(STDIN))));
`);
add('dasar','mudah','Percabangan: if, switch, match, ternary','match butuh PHP 8.',String.raw`
<?php
$nilai = 80;

if ($nilai >= 85) {
    echo "A";
} elseif ($nilai >= 70) {
    echo "B";
} else {
    echo "C";
}

echo $nilai >= 75 ? "Lulus" : "Gagal";

$hari = 2;
switch ($hari) {
    case 1: echo "Senin"; break;
    case 2: echo "Selasa"; break;
    default: echo "Lainnya";
}

echo match (true) {
    $nilai >= 85 => "Sangat baik",
    $nilai >= 70 => "Baik",
    default      => "Kurang",
};

$user = $_GET['user'] ?? 'tamu';   // null coalescing
`);
add('dasar','mudah','Perulangan','for, while, do-while, foreach.',String.raw`
<?php
for ($i = 1; $i <= 5; $i++) echo $i;

$i = 0;
while ($i < 3) { echo $i; $i++; }

do { echo "minimal sekali"; } while (false);

$data = ['a' => 1, 'b' => 2];
foreach ($data as $key => $val) {
    if ($val === 1) continue;   // lewati
    echo "$key = $val\n";
    break;                      // berhenti
}
`);
add('dasar','sedang','Function','Parameter default, by reference, variadic, arrow function.',String.raw`
<?php
function luas(float $p, float $l = 1): float {
    return $p * $l;
}

function tambahSatu(int &$x): void { $x++; }

function jumlah(int ...$angka): int {
    return array_sum($angka);
}

$kali = fn($x) => $x * 2;
$pajak = 0.1;
$total = function ($harga) use ($pajak) { return $harga * (1 + $pajak); };

echo luas(4, 5), "\n";
echo jumlah(1, 2, 3), "\n";
echo $kali(8), "\n";
echo $total(1000), "\n";
`);
add('dasar','sedang','Tanggal dan waktu','Format, selisih hari, tambah hari.',String.raw`
<?php
date_default_timezone_set('Asia/Jakarta');
echo date('d-m-Y H:i:s'), "\n";

$awal  = new DateTime('2026-01-01');
$akhir = new DateTime('2026-03-15');
echo $awal->diff($akhir)->days, " hari\n";

$awal->modify('+7 days');
echo $awal->format('Y-m-d'), "\n";

// Hitung umur
echo (new DateTime('2003-05-10'))->diff(new DateTime())->y, " tahun\n";
`);
add('dasar','susah','Exception dan baca/tulis file','try-catch, JSON, CSV.',String.raw`
<?php
function bagi(int $a, int $b): float {
    if ($b === 0) throw new InvalidArgumentException("Tidak bisa dibagi 0");
    return $a / $b;
}

try {
    echo bagi(10, 0);
} catch (InvalidArgumentException $e) {
    echo "Error: " . $e->getMessage() . "\n";
} finally {
    echo "Selesai\n";
}

file_put_contents('data.json', json_encode(['nama' => 'Budi'], JSON_PRETTY_PRINT));
$data = json_decode(file_get_contents('data.json'), true);

$f = fopen('data.csv', 'w');
fputcsv($f, ['id', 'nama'], ',', '"', '');
fputcsv($f, [1, $data['nama']], ',', '"', '');
fclose($f);
`);
add('dasar','susah','Generator dan regex','yield hemat memori; preg_match untuk validasi.',String.raw`
<?php
function hitung(int $n) {
    for ($i = 1; $i <= $n; $i++) yield $i;
}
foreach (hitung(3) as $x) echo $x;

echo preg_match('/^08\d{8,11}$/', '081234567890') ? "HP valid" : "HP tidak valid";
echo filter_var('a@b.com', FILTER_VALIDATE_EMAIL) ? "Email valid" : "Email salah";

preg_match_all('/\d+/', 'a12b345', $m);
print_r($m[0]);                                  // 12, 345
echo preg_replace('/[^a-z0-9]/i', '', 'Ha-lo 1!'); // Halo1
`);
