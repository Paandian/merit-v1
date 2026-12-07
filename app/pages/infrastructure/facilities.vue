<script setup>
const t = inject('t')

useSeoMeta({ robots: 'noindex, nofollow' })
const facilities = [
  { 
    name: 'Modern Training Kitchens', 
    desc: 'Fully equipped with industry-standard professional appliances for hands-on culinary training.',
    img: '[Facility_Kitchen_01]'
  },
  { 
    name: 'Multimedia Classrooms', 
    desc: 'Equipped with audio-visual equipment and interactive whiteboards to facilitate effective learning.',
    img: '[Facility_Classroom_01]'
  },
  { 
    name: 'Library & Resource Center', 
    desc: 'Access to research books, industry journals, and online publications for hospitality studies.',
    img: '[Facility_Library_01]'
  },
  { 
    name: 'Herb & Vegetable Garden', 
    desc: 'Outdoor training facility for learning about sustainable farming and fresh ingredient sourcing.',
    img: '[Facility_Garden_01]'
  },
  { 
    name: 'Student Lounge & Cafeteria', 
    desc: 'A relaxing social space where students prepare and serve meals under expert supervision.',
    img: '[Facility_Lounge_01]'
  }
]
</script>
<template>
  <div class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-[60vh]">
    <div class="max-w-7xl mx-auto px-4">
      <div class="mb-16">
        <h1 class="text-4xl lg:text-6xl font-bold text-merit-blue dark:text-white mb-4">{{ t('facilities') }}</h1>
        <p class="text-gray-600 dark:text-gray-400 text-xl max-w-3xl">We provide a state-of-the-art learning environment modeled after world-class professional kitchens and hospitality centers.</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div v-for="item in facilities" :key="item.name" class="group">
          <div class="aspect-[4/3] bg-gray-100 dark:bg-slate-900 rounded-3xl overflow-hidden mb-6 border border-gray-100 dark:border-slate-800 relative shadow-lg">
            <div class="absolute inset-0 flex items-center justify-center text-gray-400 font-bold text-sm tracking-widest uppercase">
              {{ item.img }}
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-merit-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <h3 class="text-2xl font-bold text-merit-blue dark:text-white mb-3 group-hover:text-merit-orange transition-colors">{{ item.name }}</h3>
          <p class="text-gray-500 dark:text-gray-400 leading-relaxed">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

