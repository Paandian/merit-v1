<script setup>
const t = inject('t')

useSeoMeta({ robots: 'noindex, nofollow' })
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-8">{{ t('career_path') }}</h1>
      <p class="text-gray-600 dark:text-gray-400 text-xl leading-relaxed">
        {{ t('careerMapping') }}
      </p>
    </div>
  </div>
</template>

