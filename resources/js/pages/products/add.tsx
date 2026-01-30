import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import AppLayout from '@/layouts/app-layout';
import { dashboard, productsstore } from '@/routes';
import type { BreadcrumbItem } from '@/types';




const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: dashboard().url,
  },
];

export default function Add() {
  
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Products" />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Add Product</h1>

        <Form
          {...productsstore.form()}
          encType="multipart/form-data"
          className="space-y-6"
          
        >
          {({ errors, processing }) => (
            <>
              {/* Top Grid */}
              <div className="">
                {errors.error &&
    
                    <div className="text-red-500 text-sm">{errors.error}</div>
                }
                {/* LEFT SIDE */}
                <div className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-1 font-medium">Name</label>
                    <input
                      type="text"
                      name="name"
                      className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground h-9 min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive mt-1 block w-full"
                    />
                    {errors.name && <InputError message={errors.name} className="mt-2"/>}
                  </div>


                  <div>
                    <label className="block mb-1 font-medium">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      name="price"
                      className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground h-9 min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive mt-1 block w-full"
                    />
                    {errors.price && <InputError message={errors.price} className="mt-2"/>}
                  </div>
                </div>

                {/* RIGHT SIDE */}
                  <div>
                    <label className="block mb-1 font-medium">Description</label>
                    <textarea
                      name="description"
                      rows={4}
                      className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground h-9 min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive mt-1 block w-full"
                    />
                    {errors.description && <InputError message={errors.description} className="mt-2"/>}
                  </div>
               
              </div>

              {/* File Upload Full Width */}
              <div>
                <label className="block mb-1 font-medium">Product Image</label>
                <input
                  type="file"
                  name="file"
                  className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground h-9 min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive mt-1 block w-full"
                />
                {errors.file && <InputError message={errors.file} className="mt-2"/>}
              </div>

              {/* Button */}
              <div>
                <button
                  type="submit"
                  disabled={processing}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
                >
                  {processing ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </>
          )}
        </Form>

      </div>
    </AppLayout>
  );
}
