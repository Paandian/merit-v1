<script setup>
const t = inject('t')
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-8">{{ t('contact') }}</h1>
      <AppConsultation />
    </div>
  </div>
</template>
