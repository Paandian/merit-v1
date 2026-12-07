<script setup>
const t = inject('t')

useSeoMeta({ robots: 'noindex, nofollow' })
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-8">{{ t('resources') }}</h1>
      <p class="text-gray-600 dark:text-gray-400 mb-12 text-lg">Detailed Tools, Equipment and Materials (TEM) available across our specialized programs.</p>
      
      <div class="space-y-12">
        <section>
          <h2 class="text-2xl font-bold text-merit-orange mb-6 border-l-4 border-merit-orange pl-4">Automotive Resources</h2>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="p-6 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800">
              <div class="font-bold text-merit-blue dark:text-blue-400 mb-2">Engine Stands</div>
              <p class="text-sm text-gray-500">Multiple diagnostic engine stands for various vehicle types.</p>
            </div>
            <!-- More resources as placeholders -->
            <div class="p-6 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 flex items-center justify-center italic text-gray-400">
              [Resource_Image_Auto]
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-merit-orange mb-6 border-l-4 border-merit-orange pl-4">Electrical & Electronics</h2>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="p-6 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800">
              <div class="font-bold text-merit-blue dark:text-blue-400 mb-2">Oscilloscopes</div>
              <p class="text-sm text-gray-500">Precision measuring instruments for electrical circuit testing.</p>
            </div>
            <div class="p-6 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 flex items-center justify-center italic text-gray-400">
              [Resource_Image_Elec]
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

