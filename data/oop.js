add('oop','mudah','Class, object, constructor','Constructor promotion PHP 8.',String.raw`
<?php
class Mahasiswa {
    public function __construct(
        public string $nama,
        public string $nim,
    ) {}

    public function info(): string {
        return "{$this->nama} ({$this->nim})";
    }
}
$m = new Mahasiswa("Budi", "123");
echo $m->info();
`);
add('oop','sedang','Encapsulation, inheritance, polymorphism','Tiga pilar yang sering ditanyakan.',String.raw`
<?php
class Rekening {
    private int $saldo = 0;                 // encapsulation
    public function setor(int $n): void {
        if ($n <= 0) throw new InvalidArgumentException("Nominal salah");
        $this->saldo += $n;
    }
    public function getSaldo(): int { return $this->saldo; }
}

class Hewan {
    public function __construct(protected string $nama) {}
    public function suara(): string { return "..."; }
}
class Kucing extends Hewan {                // inheritance
    public function suara(): string { return "{$this->nama}: meong"; }
}
class Anjing extends Hewan {
    public function suara(): string { return "{$this->nama}: guk"; }
}
foreach ([new Kucing("Mimi"), new Anjing("Bobi")] as $h) {
    echo $h->suara(), "\n";                 // polymorphism
}
`);
add('oop','sedang','Abstract, interface, static, trait','Bedakan abstract dan interface.',String.raw`
<?php
interface BisaDicetak { public function cetak(): string; }

abstract class Bentuk implements BisaDicetak {
    abstract public function luas(): float;
    public function cetak(): string { return static::class . " = " . $this->luas(); }
}

trait Penghitung {
    private static int $total = 0;
    public static function tambah(): int { return ++self::$total; }
}

class Persegi extends Bentuk {
    use Penghitung;
    public function __construct(private float $s) {}
    public function luas(): float { return $this->s ** 2; }
}

echo (new Persegi(4))->cetak(), "\n";
echo Persegi::tambah();
`);
add('oop','susah','Singleton, Factory, Dependency Injection','Design pattern yang populer.',String.raw`
<?php
class Koneksi {                              // Singleton
    private static ?Koneksi $instance = null;
    private function __construct() {}
    public static function get(): self { return self::$instance ??= new self(); }
}

interface Notifikasi { public function kirim(string $p): string; }
class Email implements Notifikasi { public function kirim(string $p): string { return "Email: $p"; } }
class Sms implements Notifikasi   { public function kirim(string $p): string { return "SMS: $p"; } }

class NotifFactory {                         // Factory
    public static function buat(string $tipe): Notifikasi {
        return match ($tipe) {
            'email' => new Email(),
            'sms'   => new Sms(),
            default => throw new InvalidArgumentException("Tipe tidak dikenal"),
        };
    }
}

class OrderService {                         // Dependency Injection
    public function __construct(private Notifikasi $notif) {}
    public function proses(): string { return $this->notif->kirim("Order diproses"); }
}

echo (new OrderService(NotifFactory::buat('email')))->proses();

// SOLID: Single responsibility, Open/closed, Liskov substitution,
// Interface segregation, Dependency inversion
`);
