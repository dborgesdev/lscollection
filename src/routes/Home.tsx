import { Hero } from '../components/Hero.tsx'
import { Benefits } from '../components/Benefits.tsx'
import { CollectionShowcase } from '../components/CollectionShowcase.tsx'
import { Featured } from '../components/Featured.tsx'
import { Story } from '../components/Story.tsx'

export function Home() {
  return <><Hero /><Benefits /><CollectionShowcase /><Featured /><Story /></>
}
