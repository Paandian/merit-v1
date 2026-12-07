<script setup>
const t = inject('t')

useSeoMeta({ robots: 'noindex, nofollow' })
const shortCourses = [
  { title: 'Intensive Course in Asian Cuisine', desc: 'Focus on ingredients, techniques, and culture behind popular Asian dishes.' },
  { title: 'Professional Bartending Course', desc: 'Cocktail recipes, bar setup, and professional service skills.' },
  { title: 'Short Course in Wine Tasting', desc: 'Learn wine types, tasting techniques, and food pairing.' },
  { title: 'Certificate in Food Safety', desc: 'Best practices for storing, preparing, and serving food safely.' },
  { title: 'Molecular Gastronomy Master Class', desc: 'Cutting-edge science-based cooking techniques.' }
]
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <div class="mb-12">
        <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-4">{{ t('short_courses') }}</h1>
        <p class="text-gray-600 dark:text-gray-400 text-xl">Intensive short-term certification courses for professional upskilling.</p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="course in shortCourses" :key="course.title" class="p-6 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <h3 class="text-xl font-bold text-merit-blue dark:text-white mb-2">{{ course.title }}</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ course.desc }}</p>
          </div>
          <button class="mt-6 text-merit-orange font-bold text-sm uppercase tracking-wider hover:underline">View Schedule &rarr;</button>
        </div>
      </div>
    </div>
  </div>
</template>

