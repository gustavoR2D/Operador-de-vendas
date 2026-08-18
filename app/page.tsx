import { CartProvider } from "@/components/cart-provider"
import { StoreHeader } from "@/components/store-header"
import { ProductGrid } from "@/components/product-grid"
import { CartPanel } from "@/components/cart-panel"

export default function Page() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <StoreHeader />

        <section className="border-b border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              Frete grátis acima de R$ 500
            </span>
            <h1 className="mt-4 max-w-2xl text-balance font-sans text-4xl font-bold tracking-tight sm:text-5xl">
              Tecnologia e acessórios com os melhores preços
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              Escolha seus produtos favoritos, ajuste as quantidades e finalize a compra em poucos cliques.
            </p>
          </div>
        </section>

        <main>
          <ProductGrid />
        </main>

        <CartPanel />

        <footer className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground sm:px-6">
            © {new Date().getFullYear()} Loja Nova. Todos os direitos reservados.
          </div>
        </footer>
      </div>
    </CartProvider>
  )
}
