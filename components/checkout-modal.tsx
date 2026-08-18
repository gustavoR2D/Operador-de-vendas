"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkout } from "@/components/checkout"
import { useCart } from "@/components/cart-provider"
import type { CheckoutLine } from "@/app/actions/stripe"

export function CheckoutModal({
  open,
  onClose,
  lines,
}: {
  open: boolean
  onClose: () => void
  lines: CheckoutLine[]
}) {
  const { clear, setIsOpen } = useCart()
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  // Reinicia o estado de sucesso sempre que o modal reabre.
  useEffect(() => {
    if (open) setCompleted(false)
  }, [open])

  function handleComplete() {
    setCompleted(true)
    clear()
  }

  function handleFinish() {
    onClose()
    setIsOpen(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Finalizar compra"
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-foreground/50 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-4 w-full max-w-2xl rounded-xl bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-sans text-lg font-bold">
            {completed ? "Pedido confirmado" : "Finalizar compra"}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Fechar checkout">
            <X className="size-5" />
          </Button>
        </div>

        {completed ? (
          <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-accent">
              <CheckCircle2 className="size-9 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="text-xl font-bold text-balance">Pagamento aprovado!</p>
              <p className="text-pretty text-muted-foreground">
                Obrigado pela compra. Você receberá a confirmação do pedido por e-mail em instantes.
              </p>
            </div>
            <Button size="lg" className="mt-2 w-full max-w-xs" onClick={handleFinish}>
              Continuar comprando
            </Button>
          </div>
        ) : (
          <div className="p-4 sm:p-5">
            {lines.length > 0 && <Checkout lines={lines} onComplete={handleComplete} />}
          </div>
        )}
      </div>
    </div>
  )
}
