import { BadgeCheck, Wallet, Headphones } from "lucide-react"

const benefits = [
  {
    icon: BadgeCheck,
    title: "Fair Prices",
    description:
      "5–8% fees only. No hidden charges. What you see is what you pay.",
  },
  {
    icon: Wallet,
    title: "Local Payment",
    description:
      "Pay with local cards, mobile money, or bank transfer. Your way.",
  },
  {
    icon: Headphones,
    title: "Island Support",
    description:
      "Real people. Real support. We speak your language.",
  },
]

export function TixWhyIslandTix() {
  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <div className="container-tix">
        {/* Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Why vibekaribe?
          </h2> 
          <p className="mt-4 text-lg text-muted-foreground">
            Built for the Caribbean. Trusted everywhere.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid gap-8 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-3xl bg-background p-8 text-center shadow-sm transition hover:shadow-md"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <benefit.icon className="h-8 w-8" />
              </div>

              <h3 className="text-xl font-semibold">{benefit.title}</h3>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
