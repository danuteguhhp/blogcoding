add('logika','mudah','Ganjil genap dan FizzBuzz','Soal pembuka paling umum.',String.raw`
<?php
for ($i = 1; $i <= 30; $i++) {
    if ($i % 15 == 0)     echo "FizzBuzz";
    elseif ($i % 3 == 0)  echo "Fizz";
    elseif ($i % 5 == 0)  echo "Buzz";
    else                  echo $i;
    echo ($i % 2 == 0 ? " (genap)" : " (ganjil)"), "\n";
}
`);
add('logika','mudah','Pola bintang dan piramida','Segitiga, terbalik, piramida, angka.',String.raw`
<?php
$n = 5;
for ($i = 1; $i <= $n; $i++) echo str_repeat('*', $i), "\n";
for ($i = $n; $i >= 1; $i--) echo str_repeat('*', $i), "\n";
for ($i = 1; $i <= $n; $i++)
    echo str_repeat(' ', $n - $i), str_repeat('*', 2 * $i - 1), "\n";
for ($i = 1; $i <= $n; $i++) echo implode(' ', range(1, $i)), "\n";
`);
add('logika','mudah','Palindrom','Kata yang sama jika dibalik.',String.raw`
<?php
function palindrom(string $s): bool {
    $b = strtolower(preg_replace('/[^a-z0-9]/i', '', $s));
    return $b === strrev($b);
}
var_dump(palindrom("Kasur rusak")); // true
`);
add('logika','mudah','Tukar variabel, faktorial, total digit','Tanpa variabel bantuan.',String.raw`
<?php
$a = 3; $b = 7;
[$a, $b] = [$b, $a];

function faktorial(int $n): int {
    return $n <= 1 ? 1 : $n * faktorial($n - 1);
}

echo "$a $b\n";
echo faktorial(5), "\n";                  // 120
echo array_sum(str_split("9875")), "\n";  // 29
`);
add('logika','sedang','Bilangan prima','Cek cukup sampai akar n.',String.raw`
<?php
function prima(int $n): bool {
    if ($n < 2) return false;
    for ($i = 2; $i * $i <= $n; $i++) {
        if ($n % $i == 0) return false;
    }
    return true;
}
echo implode(', ', array_filter(range(1, 50), 'prima'));
`);
add('logika','sedang','Fibonacci, FPB, KPK','FPB memakai algoritma Euclid.',String.raw`
<?php
function fibonacci(int $n): array {
    $f = [0, 1];
    for ($i = 2; $i < $n; $i++) $f[] = $f[$i-1] + $f[$i-2];
    return array_slice($f, 0, $n);
}
function fpb(int $a, int $b): int { return $b == 0 ? $a : fpb($b, $a % $b); }
function kpk(int $a, int $b): int { return intdiv($a * $b, fpb($a, $b)); }

echo implode(' ', fibonacci(10)), "\n";
echo fpb(48, 18), " ", kpk(4, 6), "\n";  // 6 12
`);
add('logika','sedang','Anagram, hitung vokal, huruf terbanyak','Soal manipulasi karakter.',String.raw`
<?php
function anagram(string $a, string $b): bool {
    return count_chars(strtolower($a), 1) == count_chars(strtolower($b), 1);
}
function vokal(string $s): int { return preg_match_all('/[aiueo]/i', $s); }
function terbanyak(string $s): string {
    $h = array_count_values(str_split($s));
    arsort($h);
    return (string) array_key_first($h);
}
var_dump(anagram("kasur", "rusak"));
echo vokal("Indonesia"), "\n";      // 5
echo terbanyak("mississipi"), "\n";
`);
add('logika','sedang','Deret angka (tebak pola)','Cek selisih dan rasio antar suku.',String.raw`
<?php
// Cara berpikir:
// 1. Selisih tetap      : 3, 7, 11, 15      (+4)
// 2. Rasio tetap        : 2, 6, 18, 54      (x3)
// 3. Selisih bertingkat : 2, 5, 10, 17      (+3, +5, +7)
// 4. Dua deret selang   : 1, 10, 2, 20, 3
// 5. Jumlah dua suku    : 1, 1, 2, 3, 5

function sukuBerikut(array $d): ?int {
    $beda = [];
    for ($i = 1; $i < count($d); $i++) $beda[] = $d[$i] - $d[$i-1];
    if (count(array_unique($beda)) === 1) return end($d) + $beda[0];
    $next = sukuBerikut($beda);
    return $next === null || count($beda) < 2 ? null : end($d) + $next;
}
echo sukuBerikut([2, 5, 10, 17]); // 26
`);
add('logika','susah','Two Sum dan angka hilang','Gunakan hash map agar O(n).',String.raw`
<?php
function twoSum(array $a, int $target): array {
    $lihat = [];
    foreach ($a as $i => $v) {
        if (isset($lihat[$target - $v])) return [$lihat[$target - $v], $i];
        $lihat[$v] = $i;
    }
    return [];
}
function angkaHilang(array $a): int {   // isi 1..n, hilang satu
    $n = count($a) + 1;
    return intdiv($n * ($n + 1), 2) - array_sum($a);
}
print_r(twoSum([2, 7, 11, 15], 9));   // 0, 1
echo angkaHilang([1, 2, 4, 5]);       // 3
`);
add('logika','susah','Kurung seimbang','Soal klasik memakai stack.',String.raw`
<?php
function seimbang(string $s): bool {
    $pasangan = [')' => '(', ']' => '[', '}' => '{'];
    $stack = [];
    foreach (str_split($s) as $c) {
        if (in_array($c, $pasangan)) $stack[] = $c;
        elseif (isset($pasangan[$c]) && array_pop($stack) !== $pasangan[$c]) return false;
    }
    return empty($stack);
}
var_dump(seimbang("{[()]}")); // true
var_dump(seimbang("([)]"));   // false
`);
add('logika','susah','Pecahan uang dan angka Romawi','Teknik greedy.',String.raw`
<?php
function pecahan(int $uang): array {
    $hasil = [];
    foreach ([100000,50000,20000,10000,5000,2000,1000,500] as $p) {
        if ($uang >= $p) {
            $hasil[$p] = intdiv($uang, $p);
            $uang %= $p;
        }
    }
    return $hasil;
}
function romawi(int $n): string {
    $map = ['M'=>1000,'CM'=>900,'D'=>500,'CD'=>400,'C'=>100,'XC'=>90,
            'L'=>50,'XL'=>40,'X'=>10,'IX'=>9,'V'=>5,'IV'=>4,'I'=>1];
    $r = '';
    foreach ($map as $huruf => $nilai)
        while ($n >= $nilai) { $r .= $huruf; $n -= $nilai; }
    return $r;
}
print_r(pecahan(188500));
echo romawi(2026); // MMXXVI
`);
