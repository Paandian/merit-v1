<script setup>
const colorMode = useColorMode()
const locale = ref('en')

const translations = {
    en: {
    home: 'Home',
    about: 'About Us',
    accreditation: 'Accreditation',
    programs: 'Programs',
    services: 'Services',
    infrastructure: 'Infrastructure',
    events: 'Events',
    contact: 'Contact Us',
    courses: 'Courses',
    ppt: 'PPT / RPEL',
    enroll: 'Enroll Now',
    // Infrastructure Dropdown
    facilities: 'Facilities',
    resources: 'Resources',
    // Programs Dropdown
    slapb_full: 'Full-time Courses (SLaPB)',
    short_courses: 'Short-courses',
    ppt_guidance: 'PPT Guidance and Verification',
    // Services Dropdown
    consultation: 'Consultation',
    career_path: 'Career Path',
    job_opportunity: 'Job Opportunity',
    alumni: 'Alumni',
    tagline: 'Your Skills,',
    certified: 'Nationally Certified.',
    heroText: 'Empowering the next generation of culinary and hospitality professionals. Merit Skills Academy is a premier accredited center (L02145) specializing in TVET excellence for the Food & Beverage industry in Johor.',
    pptBtn: 'F&B Management Programs',
    slapbBtn: 'Culinary & Pastry Courses',
    expertise: 'Our Expertise',
    expertiseTitle: 'Industry-Leading F&B Training',
    aboutTitle: 'Excellence in Culinary & Hospitality Education',
    aboutText: 'Founded in 1995, Merit Skills Academy (Center Code: L02145) is a premier community college in Johor Bahru. We are a proud accredited center of the Department of Skills Development under the Ministry of Human Resource, committed to bridging the gap between talent and industry demand.',
    consultationTitle: 'Start Your Culinary Journey Today.',
    consultationText: 'Whether you are an aspiring chef or a hospitality professional, our industry-standard training will set you apart. Contact our academic advisors for a free consultation.',
    visionTitle: 'Vision',
    visionText: 'To be the leading TVET institution empowering excellence in culinary and hospitality education in Malaysia and the region.',
    missionTitle: 'Mission',
    missionText: 'Provide industry-relevant training, certify workforce competencies, and partner with employers to place skilled graduates into the workforce.',
    skudaiOffice: 'Johor Bahru Campus',
    fullName: 'Full Name',
    whatsapp: 'WhatsApp Number',
    industry: 'Select Program of Interest',
    experience: 'Tell us about your background or goals...',
    submit: 'Request Information',
    slapbDesc: 'Hands-on training in culinary arts, baking, and pastry arts designed to master technical skills through intensive practical sessions.',
    pptShortDesc: 'Professional recognition and certification for experienced hospitality workers through the PPT (RPEL) pathway.',
    ppaDesc: 'Authorized Practical Assessment Center for Food & Beverage and Hospitality candidates.',
    consultDesc: 'Expert academic advising to map your career path in the global hospitality and culinary industry.',
    skmLevels: 'Certificate & Diploma Levels',
    industryPlacement: 'Hotel & Restaurant Placements',
    portfolioCoaching: 'Professional Portfolios',
    nossMapping: 'JPK NOSS Alignment',
    certifiedAssessors: 'Industry Veterans',
    standardizedVenue: 'Professional Kitchens',
    eligibilityChecks: 'Career Counseling',
    careerMapping: 'Industry Pathways'
  },
  bm: {
    home: 'Laman Utama',
    about: 'Tentang Kami',
    accreditation: 'Pentauliah',
    programs: 'Program',
    services: 'Perkhidmatan',
    infrastructure: 'Infrastruktur',
    events: 'Acara',
    contact: 'Hubungi Kami',
    courses: 'Kursus',
    ppt: 'PPT / RPEL',
    enroll: 'Daftar Sekarang',
    // Infrastruktur Dropdown
    facilities: 'Kemudahan',
    resources: 'Sumber',
    // Program Dropdown
    slapb_full: 'Kursus Sepenuh Masa (SLaPB)',
    short_courses: 'Kursus Pendek',
    ppt_guidance: 'Bimbingan & Verifikasi PPT',
    // Perkhidmatan Dropdown
    consultation: 'Konsultasi',
    career_path: 'Laluan Kerjaya',
    job_opportunity: 'Peluang Pekerjaan',
    alumni: 'Alumni',
    tagline: 'Kemahiran Anda,',
    certified: 'Diiktiraf Kebangsaan.',
    heroText: 'Memperkasakan generasi profesional kulinari dan hospitaliti seterusnya. Merit Skills Academy adalah pusat bertauliah utama (L02145) yang pakar dalam kecemerlangan TVET untuk industri Makanan & Minuman di Johor.',
    pptBtn: 'Program Pengurusan F&B',
    slapbBtn: 'Kursus Kulinari & Pastri',
    expertise: 'Kepakaran Kami',
    expertiseTitle: 'Latihan F&B Teraju Industri',
    aboutTitle: 'Kecemerlangan dalam Pendidikan Kulinari & Hospitaliti',
    aboutText: 'Ditubuhkan pada tahun 1995, Merit Skills Academy (Kod Pusat: L02145) adalah kolej komuniti terkemuka di Johor Bahru. Kami adalah pusat bertauliah Jabatan Pembangunan Kemahiran di bawah Kementerian Sumber Manusia, komited untuk merapatkan jurang antara bakat dan permintaan industri.',
    consultationTitle: 'Mulakan Kerjaya Kulinari Anda Hari Ini.',
    consultationText: 'Sama ada anda bakal cef atau profesional hospitaliti, latihan standard industri kami akan membezakan anda. Hubungi penasihat akademik kami untuk konsultasi percuma.',
    visionTitle: 'Visi',
    visionText: 'Menjadi institusi TVET terkemuka yang memperkasakan kecemerlangan dalam pendidikan kulinari dan hospitaliti di Malaysia dan rantau ini.',
    missionTitle: 'Misi',
    missionText: 'Menyediakan latihan relevan industri, mengiktiraf kompetensi tenaga kerja, dan bekerjasama dengan majikan untuk menempatkan graduan berkemahiran.',
    consultationBtn: 'Mula Konsultasi Percuma',
    skudaiOffice: 'Kampus Johor Bahru',
    fullName: 'Nama Penuh',
    whatsapp: 'Nombor WhatsApp',
    industry: 'Pilih Program Minat',
    experience: 'Ceritakan tentang latar belakang atau matlamat anda...',
    submit: 'Hantar Pertanyaan',
    slapbDesc: 'Latihan praktikal dalam seni kulinari, pembuatan roti, dan seni pastri yang direka untuk menguasai kemahiran teknikal melalui sesi amali intensif.',
    pptShortDesc: 'Pengiktirafan profesional dan pensijilan untuk pekerja hospitaliti berpengalaman melalui laluan PPT (RPEL).',
    ppaDesc: 'Pusat Penilaian Amali bertauliah untuk calon Makanan & Minuman serta Hospitaliti.',
    consultDesc: 'Khidmat nasihat akademik pakar untuk merangka laluan kerjaya anda dalam industri hospitaliti dan kulinari global.',
    skmLevels: 'Tahap Sijil & Diploma',
    industryPlacement: 'Penempatan Hotel & Restoran',
    portfolioCoaching: 'Portfolio Profesional',
    nossMapping: 'Penjajaran NOSS JPK',
    certifiedAssessors: 'Veteran Industri',
    standardizedVenue: 'Dapur Profesional',
    eligibilityChecks: 'Kaunseling Kerjaya',
    careerMapping: 'Laluan Industri',
    successTitle: 'Terima Kasih!',
    successText: 'Pakar kami akan menghubungi anda segera melalui WhatsApp.',
    errorText: 'Sesuatu tidak kena. Sila cuba lagi.'
  }
}

const t = (key) => translations[locale.value][key] || key

const toggleLocale = () => {
  locale.value = locale.value === 'en' ? 'bm' : 'en'
}

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

provide('t', t)
provide('locale', locale)
provide('toggleLocale', toggleLocale)
provide('toggleTheme', toggleTheme)
</script>

<template>
  <div :class="{ 'dark': colorMode.value === 'dark' }" class="min-h-screen transition-colors duration-300">
    <div class="bg-white dark:bg-slate-950 font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <AppTopBar />
      <AppHeader />
      <main>
        <NuxtPage />
      </main>
      <AppFooter />
      <AppScrollTop />
    </div>
  </div>
</template>

<style>
.merit-gradient-text {
  background: linear-gradient(135deg, #1E3A8A 0%, #F05822 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-pattern {
  background-image: radial-gradient(#1e3a8a 0.5px, transparent 0.5px);
  background-size: 20px 20px;
}

.dark .hero-pattern {
  background-image: radial-gradient(rgba(59, 130, 246, 0.2) 0.5px, transparent 0.5px);
}
</style>
