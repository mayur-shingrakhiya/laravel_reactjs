<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::orderBy('created_at', 'desc')->get();
        return Inertia::render('products/list', ['products' => $products->toArray()]);
    }

    public function add()
    {
        return Inertia::render('products/add');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'description' => 'required|string',
            'file' => 'required|image|max:2048',
        ]);


        try {
            // Image upload
            $path = $request->file('file')->store('products', 'public');

            // Save product
            Product::create([
                'name' => $validated['name'],
                'price' => $validated['price'],
                'description' => $validated['description'], // map desc → description column
                'image' => $path,
            ]);

            return redirect()->route('productslist')
                ->with('success', 'Product created successfully');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Something went wrong']);
        }
    }
}
