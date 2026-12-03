import { useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { Image } from '../types.ts'
import { Photo } from './Photo.tsx'

export function ProductGallery({ images }: { images: Image[] }) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [touch, setTouch] = useState(0)
  const step = (delta: number) => setActive(current => (current + delta + images.length) % images.length)
  return <section aria-label="Galeria do produto" className="grid gap-3 lg:grid-cols-[60px_1fr]">
    <div className="order-2 flex gap-2 lg:order-1 lg:flex-col">
      {images.map((image, index) => <button type="button" key={image.id} onClick={() => setActive(index)} aria-label={'Mostrar foto ' + (index + 1)} aria-pressed={active === index} className="w-[60px] border border-line p-0.5 aria-pressed:border-ink"><Photo image={image} className="aspect-[3/4] w-full object-cover" /></button>)}
    </div>
    <div className="relative order-1 min-w-0 lg:order-2" onTouchStart={event => setTouch(event.touches[0].clientX)} onTouchEnd={event => { const delta = event.changedTouches[0].clientX - touch; if (Math.abs(delta) > 45) step(delta > 0 ? -1 : 1) }}>
      <button type="button" onClick={() => setZoom(true)} aria-label="Ampliar foto do produto" className="block w-full bg-sand"><Photo image={{ ...images[active], sizes: '(max-width: 767px) 90vw, 45vw' }} className="aspect-[3/4] w-full object-cover md:max-h-[780px]" eager /><Maximize2 className="absolute right-3 top-3 bg-cream p-2" size={38} /></button>
      <button type="button" className="icon-button absolute bottom-3 left-3 bg-cream" onClick={() => step(-1)} aria-label="Foto anterior"><ChevronLeft /></button>
      <button type="button" className="icon-button absolute bottom-3 right-3 bg-cream" onClick={() => step(1)} aria-label="Próxima foto"><ChevronRight /></button>
    </div>
    {zoom && <dialog ref={dialog => { if (dialog && !dialog.open) dialog.showModal() }} aria-label="Foto ampliada" onCancel={() => setZoom(false)} className="zoom-dialog rounded-none bg-cream p-3">
      <button className="icon-button absolute right-4 top-4 bg-cream" aria-label="Fechar ampliação" onClick={() => setZoom(false)}><X /></button>
      <Photo image={{ ...images[active], sizes: '90vw' }} className="max-h-[88dvh] max-w-full object-contain" eager />
    </dialog>}
  </section>
}
