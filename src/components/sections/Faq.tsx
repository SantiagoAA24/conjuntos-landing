import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { faq } from '@/content/home'
import { SectionHeader } from './SectionHeader'

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" aria-labelledby="faq-titulo" className="bg-surface">
      <div className="container py-16 lg:py-20">
        <div className="mx-auto max-w-[880px] space-y-8">
          <SectionHeader id="faq-titulo" title={faq.title} />

          <div className="space-y-3">
            {faq.items.map((item, index) => {
              const isOpen = openIndex === index
              const panelId = `${item.id}-panel`
              const buttonId = `${item.id}-button`

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-card bg-ground"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-3 text-left md:min-h-16"
                      onClick={() =>
                        setOpenIndex((current) =>
                          current === index ? -1 : index,
                        )
                      }
                    >
                      <span className="min-w-0 text-body font-bold text-ink">
                        {item.question}
                      </span>
                      {isOpen ? (
                        <Minus
                          className="size-5 shrink-0 text-ink"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="size-5 shrink-0 text-ink"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-5 pb-5"
                  >
                    <p className="text-body text-ink-muted">{item.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
