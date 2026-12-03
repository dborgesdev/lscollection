import { Breadcrumb } from '../components/Breadcrumb.tsx'
import { CartContent } from '../components/CartContent.tsx'

export function CartPage() {
  return <><Breadcrumb current="Sacola" /><section className="shell pb-12"><h1 className="mb-7 text-5xl">Sua sacola</h1><CartContent /></section></>
}
