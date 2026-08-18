"use client"

import Image from "next/image"
import { ExternalLink, Plus, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { formatPrice, type Product } from "@/lib/products"

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {product.category}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-foreground">
            <Star className="size-3 fill-primary text-primary" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="text-pretty font-sans text-base font-semibold leading-tight">{product.name}</h3>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="font-mono text-lg font-bold tracking-tight">{formatPrice(product.price)}</span>
          <Button size="lg" onClick={() => addItem(product)} aria-label={`Adicionar ${product.name} ao carrinho`}>
            <Plus className="size-4" />
            Adicionar
          </Button>
        </div>

        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <ExternalLink className="size-3.5" />
          Ver oferta na loja parceira
        </a>
      </div>
    </article>
  )
}
