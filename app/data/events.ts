import type { Localized } from './site-content'

export type Milestone = {
  year: string
  title: Localized
  text: Localized
}

// Only verified milestones are listed here. Do not add dates from the old
// ChatGPT draft or the placeholder events page without a source.
export const milestones: Milestone[] = [
  {
    year: '2003',
    title: {
      en: 'Merit Skills Academy is founded',
      bm: 'Merit Skills Academy ditubuhkan',
    },
    text: {
      en: 'The centre is established in Taman Universiti, Johor, and begins training under JPK Centre L02145.',
      bm: 'Pusat ini ditubuhkan di Taman Universiti, Johor, dan mula melatih di bawah Pusat JPK L02145.',
    },
  },
  {
    year: 'Now',
    title: {
      en: 'Taman Pulai Utama campus',
      bm: 'Kampus Taman Pulai Utama',
    },
    text: {
      en: 'Training runs from the current campus at Jalan Pulai 22, with the F&B mockup lab, lecture room, computer lab and support spaces.',
      bm: 'Latihan dijalankan dari kampus semasa di Jalan Pulai 22, dengan makmal mockup F&B, bilik kuliah, makmal komputer dan ruang sokongan.',
    },
  },
]
