import type { Localized } from './site-content'

export type ProgrammeSector = 'fnb' | 'it'
export type FullTimeStatus = 'active' | 'pending' | 'none'

export type Programme = {
  slug: string
  code: string
  title: Localized
  sector: ProgrammeSector
  sectorLabel: Localized
  level: 2 | 3 | 4
  duration: Localized
  fullTime: FullTimeStatus
  ppaActive: boolean
  featured: boolean
  summary: Localized
  forWho: Localized
  modules?: Localized[]
}

const fnb = { en: 'Food & Beverage', bm: 'Makanan & Minuman' }
const it = { en: 'Computer Systems', bm: 'Sistem Komputer' }

export const programmes: Programme[] = [
  {
    slug: 'fb-service-operation-l2',
    code: 'I561-002-2:2018',
    title: {
      en: 'F&B Service Operation',
      bm: 'Operasi Servis Makanan & Minuman',
    },
    sector: 'fnb',
    sectorLabel: fnb,
    level: 2,
    duration: { en: '12 months', bm: '12 bulan' },
    fullTime: 'active',
    ppaActive: true,
    featured: true,
    summary: {
      en: 'A full-time SKM Level 2 programme for front-of-house service: safety and hygiene, mise en place, guest orders, serving, billing and cashiering.',
      bm: 'Program sepenuh masa SKM Tahap 2 untuk servis hadapan: keselamatan dan kebersihan, mise en place, pesanan tetamu, hidangan, bil dan juruwang.',
    },
    forWho: {
      en: 'School leavers, career changers and service staff who want a recognised Level 2 qualification.',
      bm: 'Lepasan sekolah, mereka yang bertukar kerjaya dan kakitangan servis yang mahukan kelayakan Tahap 2 yang diiktiraf.',
    },
    modules: [
      { en: 'F&B Safety, Health, Hygiene and Sanitation Practice', bm: 'Amalan Keselamatan, Kesihatan, Kebersihan dan Sanitasi F&B' },
      { en: 'F&B Pre-Preparation Operation (Mise en Place)', bm: 'Operasi Pra-Penyediaan F&B (Mise en Place)' },
      { en: 'F&B Guest Order Handling', bm: 'Pengendalian Pesanan Tetamu F&B' },
      { en: 'F&B Serving', bm: 'Penghidangan F&B' },
      { en: 'F&B Billing & Cashiering', bm: 'Bil dan Juruwang F&B' },
    ],
  },
  {
    slug: 'fb-operation-supervision-l3',
    code: 'I561-002-3:2018',
    title: {
      en: 'F&B Operation Supervision',
      bm: 'Penyeliaan Operasi Makanan & Minuman',
    },
    sector: 'fnb',
    sectorLabel: fnb,
    level: 3,
    duration: { en: '12 months', bm: '12 bulan' },
    fullTime: 'pending',
    ppaActive: true,
    featured: true,
    summary: {
      en: 'A Level 3 supervision programme covering customer service, billing control, reservations, inventory control and team supervision. PPA-PPT assessment is active; full-time delivery is pending JPK verification.',
      bm: 'Program penyeliaan Tahap 3 yang merangkumi servis pelanggan, kawalan bil, tempahan, kawalan inventori dan penyeliaan pasukan. Penilaian PPA-PPT aktif; penyampaian sepenuh masa menunggu pengesahan JPK.',
    },
    forWho: {
      en: 'Service staff ready to supervise a shift or outlet, and experienced workers seeking PPA-PPT assessment at Level 3.',
      bm: 'Kakitangan servis yang bersedia menyelia syif atau outlet, dan pekerja berpengalaman yang ingin menduduki penilaian PPA-PPT Tahap 3.',
    },
    modules: [
      { en: 'F&B Customer Service Handling', bm: 'Pengendalian Servis Pelanggan F&B' },
      { en: 'F&B Billing & Cashiering Control', bm: 'Kawalan Bil dan Juruwang F&B' },
      { en: 'F&B Reservation Handling', bm: 'Pengendalian Tempahan F&B' },
      { en: 'F&B Inventory Control', bm: 'Kawalan Inventori F&B' },
      { en: 'F&B Operation Supervision', bm: 'Penyeliaan Operasi F&B' },
    ],
  },
  {
    slug: 'fb-management-l4',
    code: 'HT-010-4:2012',
    title: {
      en: 'F&B Management',
      bm: 'Pengurusan Bahagian Makanan & Minuman',
    },
    sector: 'fnb',
    sectorLabel: fnb,
    level: 4,
    duration: { en: '12 months', bm: '12 bulan' },
    fullTime: 'pending',
    ppaActive: false,
    featured: false,
    summary: {
      en: 'A Level 4 management programme for F&B operations. Subject to JPK verification before enrolment opens.',
      bm: 'Program pengurusan Tahap 4 untuk operasi F&B. Tertakluk kepada pengesahan JPK sebelum pendaftaran dibuka.',
    },
    forWho: {
      en: 'Supervisors and outlet managers preparing for a management-level qualification.',
      bm: 'Penyelia dan pengurus outlet yang bersedia untuk kelayakan peringkat pengurusan.',
    },
  },
  {
    slug: 'computer-system-operation-l3',
    code: 'IT-020-3:2013',
    title: {
      en: 'Computer System Operation',
      bm: 'Operasi Sistem Komputer',
    },
    sector: 'it',
    sectorLabel: it,
    level: 3,
    duration: { en: '12 months', bm: '12 bulan' },
    fullTime: 'pending',
    ppaActive: true,
    featured: true,
    summary: {
      en: 'A Level 3 computer systems programme. Active as a PPA-PPT assessment area; full-time delivery is pending JPK verification.',
      bm: 'Program sistem komputer Tahap 3. Aktif sebagai bidang penilaian PPA-PPT; penyampaian sepenuh masa menunggu pengesahan JPK.',
    },
    forWho: {
      en: 'IT support staff and experienced technicians seeking a Level 3 assessment.',
      bm: 'Kakitangan sokongan IT dan juruteknik berpengalaman yang ingin menduduki penilaian Tahap 3.',
    },
  },
  {
    slug: 'computer-system-administration-l4',
    code: 'IT-020-4:2013',
    title: {
      en: 'Computer System Administration',
      bm: 'Pentadbiran Sistem Komputer',
    },
    sector: 'it',
    sectorLabel: it,
    level: 4,
    duration: { en: '12 months', bm: '12 bulan' },
    fullTime: 'pending',
    ppaActive: false,
    featured: false,
    summary: {
      en: 'A Level 4 computer systems administration programme. Subject to JPK verification before enrolment opens.',
      bm: 'Program pentadbiran sistem komputer Tahap 4. Tertakluk kepada pengesahan JPK sebelum pendaftaran dibuka.',
    },
    forWho: {
      en: 'System administrators and senior IT staff preparing for a Level 4 qualification.',
      bm: 'Pentadbir sistem dan kakitangan IT kanan yang bersedia untuk kelayakan Tahap 4.',
    },
  },
  {
    slug: 'computer-network-services-l3',
    code: 'J619-003-3:2023',
    title: {
      en: 'Computer Network Services',
      bm: 'Perkhidmatan Rangkaian Komputer',
    },
    sector: 'it',
    sectorLabel: it,
    level: 3,
    duration: { en: '12 months', bm: '12 bulan' },
    fullTime: 'pending',
    ppaActive: false,
    featured: false,
    summary: {
      en: 'A Level 3 network services programme. Subject to JPK verification before enrolment opens.',
      bm: 'Program perkhidmatan rangkaian Tahap 3. Tertakluk kepada pengesahan JPK sebelum pendaftaran dibuka.',
    },
    forWho: {
      en: 'Network support staff preparing for a Level 3 qualification.',
      bm: 'Kakitangan sokongan rangkaian yang bersedia untuk kelayakan Tahap 3.',
    },
  },
  {
    slug: 'computer-network-l4',
    code: 'J619-004-4:2024',
    title: {
      en: 'Computer Network',
      bm: 'Rangkaian Komputer',
    },
    sector: 'it',
    sectorLabel: it,
    level: 4,
    duration: { en: '12 months', bm: '12 bulan' },
    fullTime: 'pending',
    ppaActive: false,
    featured: false,
    summary: {
      en: 'A Level 4 computer network programme. Subject to JPK verification before enrolment opens.',
      bm: 'Program rangkaian komputer Tahap 4. Tertakluk kepada pengesahan JPK sebelum pendaftaran dibuka.',
    },
    forWho: {
      en: 'Network engineers and senior technicians preparing for a Level 4 qualification.',
      bm: 'Jurutera rangkaian dan juruteknik kanan yang bersedia untuk kelayakan Tahap 4.',
    },
  },
]

export const featuredProgrammes = programmes.filter((p) => p.featured)
export const ppaProgrammes = programmes.filter((p) => p.ppaActive)

export function getProgramme(slug: string) {
  return programmes.find((p) => p.slug === slug)
}

export function programmeStatusKey(programme: Programme): 'active' | 'pending' | 'ppa' {
  if (programme.fullTime === 'active') return 'active'
  if (programme.ppaActive) return 'ppa'
  return 'pending'
}

