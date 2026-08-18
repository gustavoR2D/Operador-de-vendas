"use server"

import { stripe } from "@/lib/stripe"
import { products } from "@/lib/products"

export type CheckoutLine = {
  id: string
  quantity: number
}

const MAX_QUANTITY_PER_ITEM = 99
const MAX_TOTAL_QUANTITY = 200

export async function startCheckoutSession(lines: CheckoutLine[]) {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new Error("Carrinho vazio.")
  }

  // Agrega quantidades por id para impedir linhas duplicadas contornando o limite.
  const quantities = new Map<string, number>()
  for (const line of lines) {
    if (typeof line?.id !== "string") continue
    const qty = Number(line.quantity)
    if (!Number.isInteger(qty) || qty <= 0) {
      throw new Error("Quantidade inválida.")
    }
    quantities.set(line.id, (quantities.get(line.id) ?? 0) + qty)
  }

  let totalQuantity = 0
  const lineItems = Array.from(quantities.entries()).map(([id, quantity]) => {
    // Preço é sempre buscado no servidor — o cliente nunca envia valores.
    const product = products.find((p) => p.id === id)
    if (!product) {
      throw new Error(`Produto "${id}" não encontrado.`)
    }
    if (quantity > MAX_QUANTITY_PER_ITEM) {
      throw new Error(`Quantidade máxima por item é ${MAX_QUANTITY_PER_ITEM}.`)
    }
    totalQuantity += quantity

    return {
      price_data: {
        currency: "brl",
        product_data: {
          name: product.name,
          description: product.description,
        },
        unit_amount: product.priceInCents,
      },
      quantity,
    }
  })

  if (totalQuantity > MAX_TOTAL_QUANTITY) {
    throw new Error("Quantidade total do pedido excede o limite permitido.")
  }

  const session = await stripe.checkout.sessions.create(
    {
      ui_mode: "embedded_page",
      redirect_on_completion: "never",
      line_items: lineItems,
      mode: "payment",
      // A conta tem Managed Payments ativo por padrão, que exige código fiscal
      // por item. Desativamos por sessão para usar preços simples.
      managed_payments: { enabled: false },
    },
    // Chave de idempotência evita cobrança dupla em caso de retry.
    { idempotencyKey: crypto.randomUUID() },
  )

  return session.client_secret
}
