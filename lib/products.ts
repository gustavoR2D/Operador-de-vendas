export type Product = {
  id: string
  name: string
  description: string
  price: number
  /** Preço em centavos, usado no checkout do Stripe (fonte de verdade no servidor). */
  priceInCents: number
  category: string
  rating: number
  image: string
  badge?: string
  /** Link de afiliado da loja parceira. */
  affiliateUrl: string
}

export const products: Product[] = [
  {
    id: "headphones",
    name: "Fone de Ouvido Sem Fio",
    description: "Cancelamento de ruído ativo e 40h de bateria.",
    price: 899.9,
    priceInCents: 89990,
    category: "Áudio",
    rating: 4.8,
    image: "/products/headphones.png",
    badge: "Mais vendido",
    affiliateUrl: "https://www.amazon.com.br/s?k=fone+de+ouvido+sem+fio&tag=SEU_TAG_AQUI-20",
  },
  {
    id: "watch",
    name: "Smartwatch Série 8",
    description: "Monitor de saúde, GPS e tela sempre ativa.",
    price: 1299.0,
    priceInCents: 129900,
    category: "Vestíveis",
    rating: 4.7,
    image: "/products/watch.png",
    badge: "Novo",
    affiliateUrl: "https://www.amazon.com.br/s?k=smartwatch&tag=SEU_TAG_AQUI-20",
  },
  {
    id: "speaker",
    name: "Caixa de Som Portátil",
    description: "Som 360° à prova d'água com graves potentes.",
    price: 449.9,
    priceInCents: 44990,
    category: "Áudio",
    rating: 4.6,
    image: "/products/speaker.png",
    affiliateUrl: "https://www.amazon.com.br/s?k=caixa+de+som+portatil&tag=SEU_TAG_AQUI-20",
  },
  {
    id: "keyboard",
    name: "Teclado Mecânico Compacto",
    description: "Switches silenciosos e conexão sem fio tripla.",
    price: 549.0,
    priceInCents: 54900,
    category: "Acessórios",
    rating: 4.9,
    image: "/products/keyboard.png",
    badge: "Oferta",
    affiliateUrl: "https://www.amazon.com.br/s?k=teclado+mecanico&tag=SEU_TAG_AQUI-20",
  },
  {
    id: "backpack",
    name: "Mochila para Notebook",
    description: "Compartimento acolchoado até 16'' e resistente à água.",
    price: 329.9,
    priceInCents: 32990,
    category: "Acessórios",
    rating: 4.5,
    image: "/products/backpack.png",
    affiliateUrl: "https://www.amazon.com.br/s?k=mochila+notebook&tag=SEU_TAG_AQUI-20",
  },
  {
    id: "sunglasses",
    name: "Óculos de Sol Clássico",
    description: "Proteção UV400 com armação leve em acetato.",
    price: 259.9,
    priceInCents: 25990,
    category: "Estilo",
    rating: 4.4,
    image: "/products/sunglasses.png",
    affiliateUrl: "https://www.amazon.com.br/s?k=oculos+de+sol&tag=SEU_TAG_AQUI-20",
  },
]

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}
