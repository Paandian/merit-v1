<script setup>
const t = inject('t')

useSeoMeta({ robots: 'noindex, nofollow' })
const programs = [
  {
    title: 'Diploma in Food and Beverage Management',
    description: 'Developed for students who want to manage a food and beverage operation. Covers menu planning, cost control, marketing, and sales.',
    level: 'Diploma'
  },
  {
    title: 'Certificate in Culinary Arts',
    description: 'Perfect for focusing on culinary arts. Includes food preparation, cooking techniques, and presentation.',
    level: 'Certificate'
  },
  {
    title: 'Advanced Certificate in Pastry and Baking',
    description: 'Focused on the art of pastry and baking including breads, pastries, and cakes.',
    level: 'Advanced Certificate'
  }
]
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <div class="mb-12">
        <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-4">{{ t('slapb_full') }}</h1>
        <p class="text-gray-600 dark:text-gray-400 text-xl">Full-time structured training programs (SLaPB) for aspiring hospitality professionals.</p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="program in programs" :key="program.title" class="bg-gray-50 dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 hover:border-merit-orange transition-colors">
          <span class="inline-block px-3 py-1 bg-merit-blue text-white text-xs font-bold rounded-full mb-4 uppercase tracking-widest">{{ program.level }}</span>
          <h3 class="text-2xl font-bold text-merit-blue dark:text-white mb-4">{{ program.title }}</h3>
          <p class="text-gray-500 dark:text-gray-400 leading-relaxed">{{ program.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

