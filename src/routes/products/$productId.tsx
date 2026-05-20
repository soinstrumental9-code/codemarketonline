import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find((product) => product.id === +params.productId)
    if (!product) {
      throw new Error('Produto não encontrado')
    }
    return product
  },
})

const categoryLabels: Record<string, string> = {
  plugin: 'Plugin',
  preset: 'Preset',
  sample: 'Sample',
}

const categoryColors: Record<string, string> = {
  plugin: 'bg-blue-100 text-blue-800',
  preset: 'bg-purple-100 text-purple-800',
  sample: 'bg-green-100 text-green-800',
}

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-1 text-[#1e90ff] hover:underline mb-6">
        &larr; Voltar para a loja
      </Link>

      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex flex-col md:flex-row gap-0">
        <div className="w-full md:w-[50%]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-[50%] p-8 flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryColors[product.category]}`}>
              {categoryLabels[product.category]}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-[#0a3d62] mb-4">{product.name}</h1>
          <p className="text-gray-600 leading-relaxed mb-8 flex-1">{product.description}</p>
          <div className="flex items-center justify-between border-t pt-6">
            <span className="text-3xl font-bold text-[#0a3d62]">${product.price}</span>
            <BuyButton productId={product.id} className="!bg-[#1e90ff] !text-white !border-0 hover:!bg-blue-600" />
          </div>
        </div>
      </div>
    </div>
  )
}
