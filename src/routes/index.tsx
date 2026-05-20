import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { BuyButton } from '@/components/BuyButton'
import { z } from 'zod'

const searchSchema = z.object({
  category: z.enum(['plugin', 'preset', 'sample']).optional(),
})

export const Route = createFileRoute('/')({
  validateSearch: searchSchema,
  component: ProductsIndex,
})

const categoryLabels: Record<string, string> = {
  plugin: 'Plugins',
  preset: 'Presets',
  sample: 'Samples',
}

const categoryColors: Record<string, string> = {
  plugin: 'bg-blue-100 text-blue-800',
  preset: 'bg-purple-100 text-purple-800',
  sample: 'bg-green-100 text-green-800',
}

function ProductsIndex() {
  const { category } = Route.useSearch()

  const filtered = category
    ? products.filter((p) => p.category === category)
    : products

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex gap-3 mb-8 flex-wrap">
        <Link
          to="/"
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            !category
              ? 'bg-[#1e90ff] text-white'
              : 'bg-white text-gray-600 border hover:border-[#1e90ff] hover:text-[#1e90ff]'
          }`}
        >
          Todos
        </Link>
        {(['plugin', 'preset', 'sample'] as const).map((cat) => (
          <Link
            key={cat}
            to="/"
            search={{ category: cat }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === cat
                ? 'bg-[#1e90ff] text-white'
                : 'bg-white text-gray-600 border hover:border-[#1e90ff] hover:text-[#1e90ff]'
            }`}
          >
            {categoryLabels[cat]}
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 py-20">Nenhum produto encontrado.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col"
          >
            <Link to="/products/$productId" params={{ productId: product.id.toString() }} className="block">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>

            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-2 mb-2">
                <Link
                  to="/products/$productId"
                  params={{ productId: product.id.toString() }}
                  className="hover:text-[#1e90ff] transition-colors"
                >
                  <h2 className="text-lg font-bold">{product.name}</h2>
                </Link>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ${categoryColors[product.category]}`}>
                  {categoryLabels[product.category]}
                </span>
              </div>
              <p className="text-gray-500 text-sm mb-4 flex-1">{product.shortDescription}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold text-[#0a3d62]">${product.price}</span>
                <BuyButton productId={product.id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
