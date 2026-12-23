add('laravel','mudah','Perintah artisan','Buat project dan file.',`
composer create-project laravel/laravel toko
cd toko
php artisan serve
php artisan make:model Product -mcr    # model + migration + controller resource
php artisan make:request ProductRequest
php artisan migrate
php artisan migrate:fresh --seed
php artisan route:list
php artisan storage:link
`);
add('laravel','mudah','Route dan Blade','routes/web.php dan view.',String.raw`
<?php
// routes/web.php
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn() => view('welcome'));
Route::resource('products', ProductController::class);

/* Blade:
{{ $nama }}                       output aman
@if($x) ... @else ... @endif
@foreach($products as $p) ... @endforeach
@forelse($products as $p) ... @empty Kosong @endforelse
@extends('layout')  @section('isi') ... @endsection  @yield('isi')
<form method="POST"> @csrf @method('PUT') </form>
*/
`);
add('laravel','sedang','Migration dan Model','Tabel products beserta relasi.',String.raw`
<?php
// database/migrations/xxxx_create_products_table.php (isi method up)
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained()->cascadeOnDelete();
    $table->string('name');
    $table->unsignedInteger('price');
    $table->timestamps();
});

// app/Models/Product.php (di dalam class Product)
protected $fillable = ['category_id', 'name', 'price'];

public function category()
{
    return $this->belongsTo(Category::class);
}
// di Category: return $this->hasMany(Product::class);
`);
add('laravel','sedang','Controller CRUD dan validasi','Isi ProductController.',String.raw`
<?php
namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    private function aturan(): array
    {
        return [
            'category_id' => 'required|exists:categories,id',
            'name'        => 'required|string|max:100',
            'price'       => 'required|integer|min:0',
        ];
    }

    public function index()
    {
        $products = Product::with('category')->latest()->paginate(10);
        return view('products.index', compact('products'));
    }

    public function create() { return view('products.create'); }

    public function store(Request $request)
    {
        Product::create($request->validate($this->aturan()));
        return redirect()->route('products.index')->with('success', 'Tersimpan');
    }

    public function edit(Product $product) { return view('products.edit', compact('product')); }

    public function update(Request $request, Product $product)
    {
        $product->update($request->validate($this->aturan()));
        return redirect()->route('products.index');
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return back();
    }
}
`);
add('laravel','susah','Query Eloquent, transaction, API','Yang membedakan kandidat.',String.raw`
<?php
Product::where('price', '>', 1000)->orderByDesc('price')->get();
Product::findOrFail(1);
Product::updateOrCreate(['name' => 'Pensil'], ['price' => 2000, 'category_id' => 1]);
Category::withCount('products')->withSum('products', 'price')->get();
Category::whereHas('products', fn($q) => $q->where('price', '>', 5000))->get();

DB::transaction(function () {
    $p = Product::lockForUpdate()->find(1);
    $p->decrement('price', 100);
});

// routes/api.php (Laravel 11+: jalankan php artisan install:api dulu)
Route::middleware('auth:sanctum')->apiResource('products', ProductApiController::class);
return response()->json(['data' => Product::all()], 200);
// N+1 problem: pakai with() (eager loading)
`);
