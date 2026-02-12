<script setup>
const t = inject('t')
const faculty = [
  { name: 'Chef Tan Wei Liang', role: 'Executive Director', exp: '20+ years in global F&B industry.' },
  { name: 'Chef Lee Choon Hua', role: 'Head of Culinary Arts', exp: '15+ years in top Malaysian restaurants.' },
  { name: 'Chef Azmi bin Yusoff', role: 'Head of Pastry and Baking', exp: '20+ years master pastry chef.' },
  { name: 'Mr. Goh Zhi Yong', role: 'Head of F&B Management', exp: '10+ years industry professional.' }
]
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid lg:grid-cols-2 gap-16 mb-24">
        <div>
          <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-8">{{ t('about') }}</h1>
          <p class="text-xl text-merit-orange font-bold mb-6">Established 1995 • Center Code L02145</p>
          <div class="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
            <p>Merit Skills Academy is a premier community college based in Johor Bahru, Malaysia, and a proud accredited center of the Department of Skills Development under the Ministry of Human Resource.</p>
            <p>Our mission is to provide students with the skills and knowledge they need to succeed in the food and beverage industry, and to make a positive impact on the local community.</p>
            <p>We believe that education is a lifelong journey, and we are committed to providing our students with the tools and resources they need to achieve their full potential.</p>
          </div>
        </div>
        <div class="bg-merit-blue rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl">
          <div class="absolute top-0 right-0 p-8 opacity-10">
            <svg class="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm0 3.45l8.15 14.1H3.85L12 5.45z"></path></svg>
          </div>
          <h3 class="text-3xl font-bold mb-8 relative z-10">Our Leadership</h3>
          <div class="space-y-8 relative z-10">
            <div v-for="member in faculty" :key="member.name" class="border-b border-white/10 pb-4 last:border-0">
              <div class="text-xl font-bold text-merit-orange">{{ member.name }}</div>
              <div class="text-sm font-semibold uppercase tracking-widest text-blue-200 mb-1">{{ member.role }}</div>
              <div class="text-sm opacity-70">{{ member.exp }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
