<script setup>
const t = inject('t')

useSeoMeta({ robots: 'noindex, nofollow' })
const events = [
  {
    year: '2025',
    title: 'JPK Annual Quality Audit',
    date: 'Jan 2025',
    desc: 'Maintaining our Center Code L02145 excellence with 5-star management ratings.',
    image: '[Event_Audit_2025]'
  },
  {
    year: '2010',
    title: 'Hospitality Diploma Launch',
    date: 'June 2010',
    desc: 'Introduction of our advanced diploma program in hospitality management.',
    image: '[Event_Diploma_Launch]'
  },
  {
    year: '2005',
    title: 'New Campus Opening',
    date: 'March 2005',
    desc: 'Expansion to our current state-of-the-art facility in Johor Bahru.',
    image: '[Event_Campus_2005]'
  },
  {
    year: '1995',
    title: 'Academy Foundation',
    date: '1995',
    desc: 'Merit Skills Academy founded to provide high-quality F&B vocational education.',
    image: '[Event_Founding_1995]'
  }
]
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-16">
        <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-6">{{ t('events') }}</h1>
        <div class="h-1.5 w-24 bg-merit-orange mx-auto rounded-full"></div>
      </div>

      <div class="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
        <div v-for="(event, index) in events" :key="index" class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
          <div class="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700 text-merit-blue dark:text-merit-orange shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors group-hover:bg-merit-orange group-hover:text-white">
            <span class="text-[10px] font-bold">{{ event.year }}</span>
          </div>
          <div class="w-[calc(100%-4rem)] md:w-[45%] p-6 rounded-3xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xl">
            <div class="flex items-center justify-between mb-2">
              <span class="font-brand text-merit-orange text-xl">{{ event.year }}</span>
              <time class="text-xs font-bold text-gray-400">{{ event.date }}</time>
            </div>
            <h3 class="text-2xl font-bold text-merit-blue dark:text-white mb-4">{{ event.title }}</h3>
            <div class="aspect-video bg-gray-200 dark:bg-slate-800 rounded-2xl mb-4 flex items-center justify-center text-gray-400 font-bold">
              {{ event.image }}
            </div>
            <p class="text-gray-500 dark:text-gray-400">{{ event.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

