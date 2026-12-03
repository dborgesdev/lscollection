import type { Image } from '../types.ts'
import { Photo } from './Photo.tsx'

export function CatalogIntro({ title, description, image }: { title: string; description: string; image?: Image }) {
  return <section className={image ? 'relative isolate overflow-hidden bg-espresso text-cream' : 'border-y border-line bg-sand/50'}>
    {image && <>
      <Photo image={{ ...image, sizes: '(max-width: 639px) 75vw, 55vw' }} className="absolute right-0 top-0 -z-20 h-full w-3/4 object-cover object-[center_32%] sm:w-[55%]" eager />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/20" />
    </>}
    <div className={'shell ' + (image ? 'py-12 md:py-18' : 'py-8 md:py-12')}>
      <p className={image ? 'eyebrow text-[#e3c39d]' : 'eyebrow'}>{image ? 'Coleção' : 'LS Collection'}</p>
      <h1 className="mt-2 break-words text-[clamp(2.6rem,6vw,5rem)] leading-none">{title}</h1>
      <p className={image ? 'mt-4' : 'mt-4 text-muted'}>{description}</p>
    </div>
  </section>
}
