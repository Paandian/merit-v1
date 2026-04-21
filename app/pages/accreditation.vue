<script setup>
const t = inject('t')
const accreditations = [
  { 
    title: 'Department of Skills Development (JPK)', 
    subtitle: 'Ministry of Human Resource',
    code: 'Center Code: L02145',
    desc: 'Official accreditation for providing high-quality vocational education and training in the F&B industry.',
    img: '[Certificate_JPK_L02145]'
  },
  { 
    title: 'Johor Bahru Chefs Association', 
    subtitle: 'Member & Partner',
    code: 'Institutional Member',
    desc: 'Proud member dedicated to promoting culinary arts and supporting local chefs in the Johor region.',
    img: '[Certificate_JBCA_Member]'
  }
]
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-16">
        <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-4">{{ t('accreditation') }}</h1>
        <p class="text-gray-500 dark:text-gray-400">Our center is recognized by national and international bodies for educational excellence.</p>
      </div>

      <!-- Vision & Mission -->
      <div class="grid md:grid-cols-2 gap-8 mb-12">
        <div class="p-8 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800">
          <h2 class="text-2xl font-bold text-merit-blue dark:text-white mb-3">{{ t('visionTitle') }}</h2>
          <p class="text-gray-600 dark:text-gray-400">{{ t('visionText') }}</p>
        </div>
        <div class="p-8 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800">
          <h2 class="text-2xl font-bold text-merit-blue dark:text-white mb-3">{{ t('missionTitle') }}</h2>
          <p class="text-gray-600 dark:text-gray-400">{{ t('missionText') }}</p>
        </div>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12">
        <div v-for="cert in accreditations" :key="cert.title" class="bg-gray-50 dark:bg-slate-900 rounded-[2.5rem] p-10 border border-gray-100 dark:border-slate-800 shadow-xl group hover:border-merit-orange transition-all">
          <div class="flex flex-col md:flex-row gap-8 items-center">
            <div class="w-48 h-64 bg-gray-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 font-bold text-center p-4 border-2 border-dashed border-gray-300 dark:border-slate-700">
              <img v-if="cert.img && cert.img !== ''" :src="cert.img" :alt="cert.title" class="max-h-full max-w-full object-contain" />
              <div v-else>{{ cert.img }}</div>
            </div>
            <div class="flex-1">
              <div class="text-merit-orange font-bold text-sm uppercase tracking-widest mb-2">{{ cert.subtitle }}</div>
              <h2 class="text-2xl font-bold text-merit-blue dark:text-white mb-2">{{ cert.title }}</h2>
              <div class="inline-block px-3 py-1 bg-merit-blue/10 dark:bg-blue-900/30 text-merit-blue dark:text-blue-400 text-xs font-bold rounded-full mb-4">
                {{ cert.code }}
              </div>
              <p class="text-gray-500 dark:text-gray-400 leading-relaxed">
                {{ cert.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
