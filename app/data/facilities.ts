import type { Localized } from './site-content'

export type Facility = {
  slug: string
  number: string
  title: Localized
  category: Localized
  summary: Localized
  specs: Localized[]
  image: string
  imageAlt: Localized
  featured: boolean
}

export const facilities: Facility[] = [
  {
    slug: 'fb-mockup-lab',
    number: '01',
    title: {
      en: 'F&B Mockup Lab',
      bm: 'Makmal Mockup F&B',
    },
    category: {
      en: 'Service training',
      bm: 'Latihan servis',
    },
    summary: {
      en: 'A complete fine-dining restaurant setup for service practice: tables, linen, glassware, napkin folds, order taking, billing and cashiering.',
      bm: 'Persediaan restoran fine-dining lengkap untuk latihan servis: meja, linen, gelas, lipatan napkin, mengambil pesanan, bil dan juruwang.',
    },
    specs: [
      { en: 'Fine-dining covers and service stations', bm: 'Meja fine-dining dan stesen servis' },
      { en: 'Table setting and napkin-folding practice', bm: 'Latihan susun meja dan lipatan napkin' },
      { en: 'Order handling, billing and cashiering', bm: 'Pengendalian pesanan, bil dan juruwang' },
      { en: 'Used for F&B Service Operation, Level 2', bm: 'Digunakan untuk Operasi Servis F&B, Tahap 2' },
    ],
    image: '/images/site/facilities/fb-mockup-lab.webp',
    imageAlt: {
      en: 'Fine-dining tables set with white linen, glassware and folded napkins in the F&B mockup lab',
      bm: 'Meja fine-dining dengan linen putih, gelas dan napkin berlipat di makmal mockup F&B',
    },
    featured: true,
  },
  {
    slug: 'lecture-room',
    number: '02',
    title: {
      en: 'Lecture Room',
      bm: 'Bilik Kuliah',
    },
    category: {
      en: 'Classroom',
      bm: 'Bilik kuliah',
    },
    summary: {
      en: 'A classroom for at least 25 learners, used for theory, briefings, assessment preparation and group work.',
      bm: 'Bilik kuliah untuk sekurang-kurangnya 25 pelajar, digunakan untuk teori, taklimat, persiapan penilaian dan kerja kumpulan.',
    },
    specs: [
      { en: 'Minimum 25 seats', bm: 'Minimum 25 tempat duduk' },
      { en: 'Projector and screen', bm: 'Projektor dan skrin' },
      { en: 'Whiteboard and teaching wall', bm: 'Papan putih dan dinding pengajaran' },
      { en: 'Natural light and air-conditioning', bm: 'Cahaya semula jadi dan penghawa dingin' },
    ],
    image: '/images/site/facilities/lecture-room.webp',
    imageAlt: {
      en: 'A 25-seat training classroom with desks, chairs, projector screen and whiteboard',
      bm: 'Bilik kuliah latihan 25 tempat duduk dengan meja, kerusi, skrin projektor dan papan putih',
    },
    featured: true,
  },
  {
    slug: 'computer-lab',
    number: '03',
    title: {
      en: 'Computer Training Lab',
      bm: 'Makmal Latihan Komputer',
    },
    category: {
      en: 'IT training',
      bm: 'Latihan IT',
    },
    summary: {
      en: 'A structured-cabling lab with 20 Windows 11 PCs, a network switch and a desktop server for computer system operation and administration.',
      bm: 'Makmal kabel berstruktur dengan 20 PC Windows 11, suis rangkaian dan pelayan desktop untuk operasi dan pentadbiran sistem komputer.',
    },
    specs: [
      { en: '20 Windows 11 desktop PCs', bm: '20 PC desktop Windows 11' },
      { en: 'Structured cabling and network switch', bm: 'Kabel berstruktur dan suis rangkaian' },
      { en: 'Desktop server for lab exercises', bm: 'Pelayan desktop untuk latihan makmal' },
      { en: 'Used for computer systems training and assessment', bm: 'Digunakan untuk latihan dan penilaian sistem komputer' },
    ],
    image: '/images/site/facilities/computer-lab.webp',
    imageAlt: {
      en: 'A computer training lab with rows of Windows 11 desktops, structured cabling and a network rack',
      bm: 'Makmal latihan komputer dengan barisan desktop Windows 11, kabel berstruktur dan rak rangkaian',
    },
    featured: true,
  },
  {
    slug: 'resource-room',
    number: '04',
    title: {
      en: 'Resource Room',
      bm: 'Bilik Sumber',
    },
    category: {
      en: 'Study support',
      bm: 'Sokongan pembelajaran',
    },
    summary: {
      en: 'A quiet room for reading, research and self-study, with reference materials for F&B and computer systems.',
      bm: 'Bilik tenang untuk membaca, penyelidikan dan belajar sendiri, dengan bahan rujukan F&B dan sistem komputer.',
    },
    specs: [
      { en: 'Reference books and course materials', bm: 'Buku rujukan dan bahan kursus' },
      { en: 'Study tables', bm: 'Meja belajar' },
      { en: 'Quiet individual work', bm: 'Kerja individu yang tenang' },
    ],
    image: '/images/site/facilities/resource-room.webp',
    imageAlt: {
      en: 'A resource room with bookshelves, study tables and quiet reading space',
      bm: 'Bilik sumber dengan rak buku, meja belajar dan ruang membaca yang tenang',
    },
    featured: false,
  },
  {
    slug: 'surau',
    number: '05',
    title: {
      en: 'Surau',
      bm: 'Surau',
    },
    category: {
      en: 'Student support',
      bm: 'Sokongan pelajar',
    },
    summary: {
      en: 'A clean prayer space on campus for students and staff.',
      bm: 'Ruang solat yang bersih di kampus untuk pelajar dan kakitangan.',
    },
    specs: [
      { en: 'Prayer space', bm: 'Ruang solat' },
      { en: 'Ablution area', bm: 'Ruang wuduk' },
      { en: 'Separate from teaching rooms', bm: 'Berasingan daripada bilik pengajaran' },
    ],
    image: '/images/site/facilities/surau.webp',
    imageAlt: {
      en: 'A simple, clean surau with prayer mats and a qiblah wall',
      bm: 'Surau yang ringkas dan bersih dengan sejadah dan dinding kiblat',
    },
    featured: false,
  },
  {
    slug: 'discussion-area',
    number: '06',
    title: {
      en: 'Discussion Area',
      bm: 'Ruang Perbincangan',
    },
    category: {
      en: 'Student support',
      bm: 'Sokongan pelajar',
    },
    summary: {
      en: 'A small shared area for group work, assessment preparation and informal discussion between classes.',
      bm: 'Ruang kecil untuk kerja kumpulan, persiapan penilaian dan perbincangan tidak formal antara kelas.',
    },
    specs: [
      { en: 'Group tables and seating', bm: 'Meja kumpulan dan tempat duduk' },
      { en: 'Near the classrooms and resource room', bm: 'Berhampiran bilik kuliah dan bilik sumber' },
      { en: 'Informal study and briefing space', bm: 'Ruang belajar dan taklimat tidak formal' },
    ],
    image: '/images/site/facilities/discussion-area.webp',
    imageAlt: {
      en: 'A small discussion area with tables, chairs and natural light',
      bm: 'Ruang perbincangan kecil dengan meja, kerusi dan cahaya semula jadi',
    },
    featured: false,
  },
]

export const featuredFacilities = facilities.filter((facility) => facility.featured)



