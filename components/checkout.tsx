"use client"

import { useCallback } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { startCheckoutSession, type CheckoutLine } from "@/app/actions/stripe"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export function Checkout({ lines, onComplete }: { lines: CheckoutLine[]; onComplete?: () => void }) {
  const fetchClientSecret = useCallback(async () => {
    const clientSecret = await startCheckoutSession(lines)
    if (!clientSecret) throw new Error("Não foi possível iniciar o checkout.")
    return clientSecret
  }, [lines])

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret, onComplete }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
