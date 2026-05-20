import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl p-12 border border-gray-200 text-center max-w-lg shadow-sm">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
          ✓
        </div>
        <h1 className="text-3xl font-bold text-[#0a3d62] mb-4">Compra Realizada!</h1>
        <p className="text-gray-600 mb-8">
          Obrigado pela sua compra! Em breve você receberá o link de download por e-mail.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-lg bg-[#1e90ff] text-white font-semibold hover:bg-blue-600 transition-colors"
        >
          Voltar à Loja
        </Link>
      </div>
    </div>
  )
}
