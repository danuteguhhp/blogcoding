add('stringarray','mudah','Fungsi string penting','Paling sering ditanyakan.',String.raw`
<?php
$s = "Belajar PHP";
echo strlen($s);                      // panjang
echo strtoupper($s), strtolower($s);
echo ucwords("halo dunia");
echo strrev($s);                      // balik
echo str_word_count($s);              // jumlah kata
echo str_replace("PHP", "SQL", $s);
echo substr($s, 0, 7);                // Belajar
echo strpos($s, "PHP");               // 8 (false jika tidak ada)
var_dump(str_contains($s, "PHP"));    // PHP 8
print_r(explode(" ", $s));
echo implode("-", ['a', 'b']);
print_r(str_split("abc"));
echo trim("  x  "), str_pad("7", 3, "0", STR_PAD_LEFT); // x007
`);
add('stringarray','mudah','Fungsi array penting','Tambah, hapus, cari, urutkan.',String.raw`
<?php
$a = [5, 2, 8, 2];
$a[] = 10;                       // tambah di akhir
array_pop($a);                   // hapus akhir
array_unshift($a, 1);            // tambah di awal
array_shift($a);                 // hapus awal

echo count($a), array_sum($a), max($a), min($a);
var_dump(in_array(8, $a));
echo array_search(8, $a);        // indeks
print_r(array_unique($a));
print_r(array_reverse($a));
print_r(array_merge($a, [100]));
print_r(array_slice($a, 1, 2));
print_r(array_count_values($a));

sort($a);    // naik (rsort = turun)
$n = ['b' => 2, 'a' => 1];
asort($n);   // urut nilai, key tetap
ksort($n);   // urut key
`);
add('stringarray','sedang','map, filter, reduce, usort','Olah data array tanpa loop manual.',String.raw`
<?php
$siswa = [
    ['nama' => 'Ani',  'nilai' => 80, 'kelas' => 'A'],
    ['nama' => 'Budi', 'nilai' => 60, 'kelas' => 'B'],
    ['nama' => 'Cici', 'nilai' => 90, 'kelas' => 'A'],
];

$nama  = array_map(fn($s) => $s['nama'], $siswa);
$lulus = array_filter($siswa, fn($s) => $s['nilai'] >= 75);
$total = array_reduce($siswa, fn($t, $s) => $t + $s['nilai'], 0);
usort($siswa, fn($x, $y) => $y['nilai'] <=> $x['nilai']);   // nilai turun
$kolom = array_column($siswa, 'nilai', 'nama');

// Kelompokkan per kelas
$grup = [];
foreach ($siswa as $s) $grup[$s['kelas']][] = $s['nama'];

print_r($grup);
echo $total / count($siswa);
`);
add('stringarray','sedang','Matriks (array 2 dimensi)','Transpose, diagonal, putar 90 derajat.',String.raw`
<?php
$m = [[1,2,3],[4,5,6],[7,8,9]];
$n = count($m);

$transpose = array_map(null, ...$m);
$putar90 = array_map(fn($kol) => array_reverse($kol), $transpose);

$d1 = $d2 = 0;
for ($i = 0; $i < $n; $i++) {
    $d1 += $m[$i][$i];
    $d2 += $m[$i][$n - 1 - $i];
}
echo "Diagonal: $d1 dan $d2\n";

foreach ($putar90 as $baris) echo implode(' ', $baris), "\n";
`);
add('stringarray','susah','Substring terpanjang tanpa huruf berulang','Teknik sliding window.',String.raw`
<?php
function terpanjang(string $s): int {
    $posisi = [];
    $awal = $maks = 0;
    for ($i = 0; $i < strlen($s); $i++) {
        $c = $s[$i];
        if (isset($posisi[$c]) && $posisi[$c] >= $awal) $awal = $posisi[$c] + 1;
        $posisi[$c] = $i;
        $maks = max($maks, $i - $awal + 1);
    }
    return $maks;
}
echo terpanjang("abcabcbb"); // 3
`);
add('stringarray','susah','Kompresi string dan array flatten','aaabcc menjadi a3b1c2.',String.raw`
<?php
function kompres(string $s): string {
    $hasil = '';
    $n = strlen($s);
    for ($i = 0, $hitung = 1; $i < $n; $i++, $hitung++) {
        if ($i + 1 === $n || $s[$i] !== $s[$i + 1]) {
            $hasil .= $s[$i] . $hitung;
            $hitung = 0;
        }
    }
    return $hasil;
}

function flatten(array $a): array {
    $out = [];
    array_walk_recursive($a, function ($v) use (&$out) { $out[] = $v; });
    return $out;
}

echo kompres("aaabcc"), "\n";
print_r(flatten([1, [2, [3, 4]], 5]));
`);
