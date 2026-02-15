'use client';

import React from "react"
import { useState } from "react"

type Product = {
  category: string;
  price: string;
  stocked: boolean;
  name: string;
}

const products: Product[] = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
]

export default function Page() {
  return (
    <FilterableProductTable products={products} />
  )
}

function FilterableProductTable({ products }: { products: Product[] }) {
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <div className="p-8 max-w-md mx-auto">
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />
      <ProductTable
        products={products}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />
    </div>
  )
}

function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange,
}: {
  filterText: string;
  inStockOnly: boolean;
  onFilterTextChange: (value: string) => void;
  onInStockOnlyChange: (value: boolean) => void;
}) {
  return (
    <form className="mb-4">
      <input
        type="text"
        value={filterText}
        placeholder="Search..."
        onChange={(e) => onFilterTextChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded mb-2"
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnlyChange(e.target.checked)}
          className="w-4 h-4"
        />
        <span className="text-sm">Only show products in stock</span>
      </label>
    </form>
  )
}

function ProductTable({
  products,
  filterText,
  inStockOnly
}: {
  products: Product[],
  filterText: string,
  inStockOnly: boolean
}) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b-2 border-gray-400">
          <th className="text-left py-2 px-2">Name</th>
          <th className="text-left py-2 px-2">Price</th>
        </tr>
      </thead>
      <tbody>
        {Array.from(new Set(products.map(p => p.category))).map((category) => (
          <React.Fragment key={category}>
            <ProductCategoryRow category={category} />

            {products
              .filter((product) => {
                if (product.category !== category) return false;

                if (!product.name.toLowerCase().includes(filterText.toLowerCase())) {
                  return false;
                }

                if (inStockOnly && !product.stocked) {
                  return false;
                }

                return true;
              })
              .map((product) => (
                <ProductRow key={product.name} product={product} />
              ))}
          </React.Fragment>
        ))}
      </tbody>
    </table>
  )
}

function ProductCategoryRow({ category }: { category: string }) {
  return (
    <tr>
      <th colSpan={2} className="text-left font-bold pt-4 pb-1 px-2">
        {category}
      </th>
    </tr>
  )
}

function ProductRow({ product }: { product: Product }) {
  return (
    <tr className="border-b border-gray-200">
      <td className="py-1 px-2">
        <span className={product.stocked ? '' : 'text-red-500'}>
          {product.name}
        </span>
      </td>
      <td className="py-1 px-2">{product.price}</td>
    </tr>
  )
}