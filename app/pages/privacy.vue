<script setup>
const locale = inject('locale', ref('en'))

useSeoMeta({
  title: 'Privacy notice | Merit Skills Academy',
  description: 'How Merit Skills Academy handles enquiry and personal data.',
  robots: 'noindex, follow',
})
</script>

<template>
  <div>
    <div class="site-container page-head">
      <p class="eyebrow">{{ locale === 'bm' ? 'Perundangan' : 'Legal' }}</p>
      <h1>{{ locale === 'bm' ? 'Notis privasi' : 'Privacy notice' }}</h1>
      <p>
        {{ locale === 'bm'
          ? 'Notis ringkas tentang cara kami menggunakan maklumat yang anda hantar melalui laman ini.'
          : 'A short notice on how we use the information you send through this site.' }}
      </p>
    </div>

    <section class="section section--tight">
      <div class="site-container">
        <div class="about-grid">
          <div>
            <h2 class="section-title">{{ locale === 'bm' ? 'Apa yang kami kumpul' : 'What we collect' }}</h2>
            <p class="about-body">
              {{ locale === 'bm'
                ? 'Nama, nombor telefon atau WhatsApp, e-mel (jika diberi), program yang diminati dan mesej yang anda hantar melalui borang pertanyaan.'
                : 'Name, phone or WhatsApp number, email (if provided), programme of interest and the message you send through the enquiry form.' }}
            </p>
          </div>
          <div>
            <h2 class="section-title">{{ locale === 'bm' ? 'Mengapa kami mengumpulnya' : 'Why we collect it' }}</h2>
            <p class="about-body">
              {{ locale === 'bm'
                ? 'Untuk menjawab pertanyaan anda, menyemak kelayakan program atau penilaian, dan menghubungi anda semula. Kami tidak menjual data anda.'
                : 'To answer your enquiry, check programme or assessment eligibility, and contact you back. We do not sell your data.' }}
            </p>
          </div>
        </div>

        <hr class="rule my-12" />

        <div class="about-grid">
          <div>
            <h2 class="section-title">{{ locale === 'bm' ? 'Berapa lama' : 'How long' }}</h2>
            <p class="about-body">
              {{ locale === 'bm'
                ? 'Kami menyimpan pertanyaan selama diperlukan untuk menjawab dan menguruskan permohonan anda, atau sehingga anda meminta pemadaman.'
                : 'We keep enquiries for as long as needed to respond and manage your application, or until you ask us to delete them.' }}
            </p>
          </div>
          <div>
            <h2 class="section-title">{{ locale === 'bm' ? 'Hubungi kami' : 'Contact us' }}</h2>
            <p class="about-body">
              {{ locale === 'bm'
                ? 'Untuk akses, pembetulan atau pemadaman data, e-mel operation@merit.edu.my atau hubungi 07-562 7290.'
                : 'For access, correction or deletion, email operation@merit.edu.my or call 07-562 7290.' }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
