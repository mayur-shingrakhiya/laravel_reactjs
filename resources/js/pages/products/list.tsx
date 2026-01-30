import type { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Head, usePage, Link } from '@inertiajs/react';
import type { TableColumn } from 'react-data-table-component';
import DataTable from 'react-data-table-component';
import AppLayout from '@/layouts/app-layout';
import { dashboard, productsadd } from '@/routes';
import type { BreadcrumbItem } from '@/types';

// Product type
type Product = {
  id: number;
  name: string;
  price: number;
};


interface PaginatedProducts {
  data: Product[];
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
}


interface PageProps extends InertiaPageProps {
  products: PaginatedProducts;
}

// Breadcrumbs
const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: dashboard().url,
  },
];

// Columns for DataTable
const columns: TableColumn<Product>[] = [
  {
    name: '#',
    selector: (_row: Product, index?: number) => (index ?? 0) + 1,
    sortable: false,
    width: '60px',
  },
  {
    name: 'Name',
    selector: (row: Product) => row.name,
    sortable: true,
  },
  {
    name: 'Price',
    selector: (row: Product) => row.price,
    sortable: true,
  },
];

export default function List() {
  // Pull paginated products from Inertia
  const { products  } = usePage<PageProps>().props;

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Products" />
      
      <div className="p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-white">Products</h1>

          <Link
            href={productsadd()}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3"
          >
            + Add Product
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900 shadow">
          {products && products.length > 0 ? (
            <div className="overflow-x-auto">
               <DataTable
                  columns={columns}
                  data={products} // just products array
                  pagination
                  highlightOnHover
                />
            </div>
          ) : (
            // Empty state
            <div className="flex flex-col items-center justify-center py-16 text-neutral-400">
              <p className="text-lg font-medium">No products found</p>
              <p className="mt-1 text-sm">Start by adding your first product</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
