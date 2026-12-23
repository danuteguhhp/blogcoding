add('algoritma','mudah','Linear search dan binary search','Binary search wajib data terurut.',String.raw`
<?php
function linear(array $a, $x): int {
    foreach ($a as $i => $v) if ($v === $x) return $i;
    return -1;
}
function binary(array $a, int $x): int {
    $l = 0; $r = count($a) - 1;
    while ($l <= $r) {
        $m = intdiv($l + $r, 2);
        if ($a[$m] === $x) return $m;
        if ($a[$m] < $x) $l = $m + 1; else $r = $m - 1;
    }
    return -1;
}
echo linear([4, 2, 9], 9), " ", binary([1, 3, 5, 7, 9], 7); // 2 3
`);
add('algoritma','mudah','Stack dan Queue','LIFO dan FIFO.',String.raw`
<?php
$stack = [];
array_push($stack, 1, 2, 3);
echo array_pop($stack);     // 3 (terakhir masuk, pertama keluar)

$queue = new SplQueue();
$queue->enqueue('A');
$queue->enqueue('B');
echo $queue->dequeue();     // A (pertama masuk, pertama keluar)
`);
add('algoritma','sedang','Bubble, Selection, Insertion Sort','Sering diminta tanpa fungsi sort().',String.raw`
<?php
function bubble(array $a): array {
    $n = count($a);
    for ($i = 0; $i < $n - 1; $i++) {
        $tukar = false;
        for ($j = 0; $j < $n - $i - 1; $j++) {
            if ($a[$j] > $a[$j+1]) {
                [$a[$j], $a[$j+1]] = [$a[$j+1], $a[$j]];
                $tukar = true;
            }
        }
        if (!$tukar) break;
    }
    return $a;
}
function selection(array $a): array {
    for ($i = 0; $i < count($a) - 1; $i++) {
        $min = $i;
        for ($j = $i + 1; $j < count($a); $j++) if ($a[$j] < $a[$min]) $min = $j;
        [$a[$i], $a[$min]] = [$a[$min], $a[$i]];
    }
    return $a;
}
function insertion(array $a): array {
    for ($i = 1; $i < count($a); $i++) {
        $k = $a[$i];
        for ($j = $i - 1; $j >= 0 && $a[$j] > $k; $j--) $a[$j+1] = $a[$j];
        $a[$j+1] = $k;
    }
    return $a;
}
echo implode(' ', bubble([5,1,4,2])), "\n";
echo implode(' ', selection([5,1,4,2])), "\n";
echo implode(' ', insertion([5,1,4,2])), "\n";
`);
add('algoritma','susah','Quick Sort dan Merge Sort','Rata-rata O(n log n).',String.raw`
<?php
function quick(array $a): array {
    if (count($a) < 2) return $a;
    $p = array_shift($a);
    $kiri  = array_filter($a, fn($x) => $x < $p);
    $kanan = array_filter($a, fn($x) => $x >= $p);
    return array_merge(quick(array_values($kiri)), [$p], quick(array_values($kanan)));
}
function mergeSort(array $a): array {
    if (count($a) < 2) return $a;
    $t = intdiv(count($a), 2);
    $l = mergeSort(array_slice($a, 0, $t));
    $r = mergeSort(array_slice($a, $t));
    $h = [];
    while ($l && $r) $h[] = $l[0] <= $r[0] ? array_shift($l) : array_shift($r);
    return array_merge($h, $l, $r);
}
echo implode(' ', quick([8,3,5,1])), "\n";
echo implode(' ', mergeSort([8,3,5,1])), "\n";
`);
add('algoritma','susah','Rekursi + memoization (dynamic programming)','Contoh: naik tangga dan koin minimum.',String.raw`
<?php
function tangga(int $n, array &$memo = []): int {
    if ($n <= 1) return 1;
    return $memo[$n] ??= tangga($n-1, $memo) + tangga($n-2, $memo);
}
function koinMin(array $koin, int $target): int {
    $dp = array_fill(0, $target + 1, PHP_INT_MAX);
    $dp[0] = 0;
    for ($i = 1; $i <= $target; $i++)
        foreach ($koin as $k)
            if ($k <= $i && $dp[$i-$k] !== PHP_INT_MAX)
                $dp[$i] = min($dp[$i], $dp[$i-$k] + 1);
    return $dp[$target] === PHP_INT_MAX ? -1 : $dp[$target];
}
echo tangga(10), " ", koinMin([1, 3, 4], 6); // 89 2
`);
add('algoritma','susah','Linked list, Binary Search Tree, BFS','Struktur data yang kadang diujikan.',String.raw`
<?php
class Node {
    public ?Node $kiri = null, $kanan = null;
    public function __construct(public int $nilai) {}
}
function sisip(?Node $akar, int $v): Node {
    if (!$akar) return new Node($v);
    if ($v < $akar->nilai) $akar->kiri = sisip($akar->kiri, $v);
    else $akar->kanan = sisip($akar->kanan, $v);
    return $akar;
}
function inorder(?Node $n): void {
    if (!$n) return;
    inorder($n->kiri); echo $n->nilai, " "; inorder($n->kanan);
}
$akar = null;
foreach ([5,3,8,1] as $v) $akar = sisip($akar, $v);
inorder($akar);  // 1 3 5 8

function bfs(array $graf, string $mulai): array {
    $antri = [$mulai]; $dilihat = [$mulai => true]; $urutan = [];
    while ($antri) {
        $u = array_shift($antri);
        $urutan[] = $u;
        foreach ($graf[$u] ?? [] as $v)
            if (!isset($dilihat[$v])) { $dilihat[$v] = true; $antri[] = $v; }
    }
    return $urutan;
}
print_r(bfs(['A'=>['B','C'], 'B'=>['D']], 'A'));

$list = new SplDoublyLinkedList();
$list->push(1); $list->push(2);
`);
