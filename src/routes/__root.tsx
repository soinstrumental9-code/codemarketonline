import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'CodeMarket Online - Loja Digital' },
      { name: 'description', content: 'Loja de Plugins, Presets e Samples' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-100 min-h-screen flex flex-col">
        <header className="bg-[#0a3d62] text-white py-6 text-center">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <h1 className="text-3xl font-bold tracking-tight">CodeMarket Online</h1>
            <p className="text-blue-200 text-sm mt-1">Loja de Plugins, Presets e Samples</p>
          </Link>
        </header>

        <nav className="bg-[#1e90ff] py-3 text-center shadow-md">
          <div className="flex justify-center gap-6 flex-wrap px-4">
            <Link to="/" className="text-white font-semibold hover:text-blue-100 transition-colors">
              Início
            </Link>
            <Link to="/" search={{ category: 'plugin' }} className="text-white font-semibold hover:text-blue-100 transition-colors">
              Plugins
            </Link>
            <Link to="/" search={{ category: 'preset' }} className="text-white font-semibold hover:text-blue-100 transition-colors">
              Presets
            </Link>
            <Link to="/" search={{ category: 'sample' }} className="text-white font-semibold hover:text-blue-100 transition-colors">
              Samples
            </Link>
          </div>
        </nav>

        <main className="flex-1">
          {children}
        </main>

        <footer className="bg-[#0a3d62] text-white text-center py-4 mt-8">
          <p className="text-sm">&copy; 2026 CodeMarket Online — Todos os direitos reservados</p>
        </footer>

        <Scripts />
      </body>
    </html>
  )
}
