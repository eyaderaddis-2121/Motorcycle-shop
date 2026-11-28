import { ShoppingBasket } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { CartLines, SummaryRows } from '../components/Cart'
import { Card, EmptyState, PageHeader } from '../components/Primitives'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function CartPage() {
  useDocumentTitle('Cart')
  const { summary, clear } = useStore()
  const empty = summary.lines.length === 0
  return (
    <>
      <PageHeader title="Your" accent="cart" body={empty ? undefined : `${summary.itemCount} ${summary.itemCount === 1 ? 'item' : 'items'}, saved on this device.`} />
      <div className="container-page">
        {empty ? (
          <EmptyState
            icon={ShoppingBasket}
            title="Your cart is empty"
            body="Bikes you reserve and gear you add appear here, and stay after a reload."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <ButtonLink to="/models">Browse models</ButtonLink>
                <ButtonLink to="/gear" variant="outline">
                  Shop gear
                </ButtonLink>
              </div>
            }
          />
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1.6fr_1fr]">
            <Card className="p-6 md:p-8">
              <CartLines />
              <button type="button" onClick={clear} className="mt-4 inline-flex min-h-10 items-center text-[15px] text-muted underline-offset-4 hover:text-red-ink hover:underline">
                Empty cart
              </button>
            </Card>
            <Card as="aside" className="flex flex-col gap-6 p-6 md:p-8 lg:sticky lg:top-6" aria-label="Order summary">
              <h2 className="text-xl font-semibold tracking-tight">Summary</h2>
              <SummaryRows summary={summary} />
              {summary.bikeCount > 0 && <p className="text-sm text-muted">Bikes are reserved with a $500 refundable deposit each. The balance is paid at your dealer.</p>}
              <ButtonLink to="/checkout" size="lg">
                Checkout
              </ButtonLink>
              <ButtonLink to="/gear" variant="ghost">
                Keep shopping
              </ButtonLink>
            </Card>
          </div>
        )}
      </div>
    </>
  )
}
