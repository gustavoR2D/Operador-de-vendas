"use client"

import { useState } from "react"
import Image from "next/image"
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FREE_SHIPPING_THRESHOLD, useCart } from "@/components/cart-provider"
import { CheckoutModal } from "@/components/checkout-modal"
import { formatPrice } from "@/lib/products"

export function CartPanel() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clear, subtotal, shipping, total } = useCart()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const checkoutLines = items.map((item) => ({ id: item.product.id, quantity: item.quantity }))

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden={!isOpen}
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-foreground/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Carrinho de compras"
        aria-modal="true"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="flex items-center gap-2 font-sans text-lg font-bold">
            <ShoppingBag className="size-5" />
            Seu carrinho
          </h2>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} aria-label="Fechar carrinho">
            <X className="size-5" />
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="size-6 text-muted-foreground" />
            </span>
            <p className="font-medium">Seu carrinho está vazio</p>
            <p className="text-sm text-muted-foreground">Adicione produtos para começar suas compras.</p>
            <Button variant="outline" size="lg" onClick={() => setIsOpen(false)}>
              Continuar comprando
            </Button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            <div className="border-b border-border px-5 py-3">
              <p className="text-sm text-muted-foreground">
                {remainingForFreeShipping > 0 ? (
                  <>
                    Faltam <span className="font-semibold text-foreground">{formatPrice(remainingForFreeShipping)}</span>{" "}
                    para o frete grátis
                  </>
                ) : (
                  <span className="font-semibold text-primary">Você ganhou frete grátis!</span>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Items */}
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {items.map((item) => (
                <li key={item.product.id} className="flex gap-3 py-4">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={item.product.image || "/placeholder.svg"}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold leading-tight">{item.product.name}</h3>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-muted-foreground transition-colors hover:text-destructive"
                        aria-label={`Remover ${item.product.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <span className="font-mono text-sm text-muted-foreground">{formatPrice(item.product.price)}</span>

                    <div className="mt-auto flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-lg border border-border">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="size-3.5" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium tabular-nums">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="size-3.5" />
                        </Button>
                      </div>
                      <span className="font-mono text-sm font-semibold">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Summary */}
            <div className="border-t border-border px-5 py-4">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="font-mono tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Frete</dt>
                  <dd className="font-mono tabular-nums">{shipping === 0 ? "Grátis" : formatPrice(shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-base font-bold">
                  <dt>Total</dt>
                  <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
                </div>
              </dl>

              <Button
                size="lg"
                className="mt-4 h-11 w-full text-base"
                onClick={() => setCheckoutOpen(true)}
              >
                Finalizar compra
              </Button>
              <button
                onClick={clear}
                className="mt-2 w-full text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Esvaziar carrinho
              </button>
            </div>
          </>
        )}
      </aside>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} lines={checkoutLines} />
    </>
  )
}
