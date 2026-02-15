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
    <div className="p-8 max-w-md mx-auto">
      {/* 検索バー */}
      <form className="mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="w-full px-3 py-2 border border-gray-300 rounded mb-2"
        />
        <label className="flex items-center gap-2">
          <input type="checkbox" className="w-4 h-4" />
          <span className="text-sm">Only show products in stock</span>
        </label>
      </form>

      {/* テーブル */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-gray-400">
            <th className="text-left py-2 px-2">Name</th>
            <th className="text-left py-2 px-2">Price</th>
          </tr>
        </thead>
        <tbody>
          {/* Fruits カテゴリー */}
          <tr>
            <th colSpan={2} className="text-left font-bold pt-4 pb-1 px-2">
              Fruits
            </th>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="py-1 px-2">Apple</td>
            <td className="py-1 px-2">$1</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="py-1 px-2">Dragonfruit</td>
            <td className="py-1 px-2">$1</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="py-1 px-2">
              <span className="text-red-500">Passionfruit</span>
            </td>
            <td className="py-1 px-2">$2</td>
          </tr>

          {/* Vegetables カテゴリー */}
          <tr>
            <th colSpan={2} className="text-left font-bold pt-4 pb-1 px-2">
              Vegetables
            </th>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="py-1 px-2">Spinach</td>
            <td className="py-1 px-2">$2</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="py-1 px-2">
              <span className="text-red-500">Pumpkin</span>
            </td>
            <td className="py-1 px-2">$4</td>
          </tr>
          <tr className="border-b border-gray-200">
            <td className="py-1 px-2">Peas</td>
            <td className="py-1 px-2">$1</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}