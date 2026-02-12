<script setup>
const t = inject('t')
</script>

<template>
  <section id="courses" class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4">
      <div class="mb-16 text-center md:text-left">
        <span class="text-merit-orange font-bold text-sm tracking-widest uppercase mb-2 block">{{ t('expertise') }}</span>
        <h2 class="font-heading text-4xl font-bold text-merit-blue dark:text-white">{{ t('expertiseTitle') }}</h2>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Card 1 -->
        <div class="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:border-merit-orange/30 hover:shadow-2xl transition-all group">
          <div class="w-14 h-14 bg-merit-light dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-merit-blue dark:text-blue-400 mb-6 group-hover:bg-merit-orange group-hover:text-white transition-all">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          </div>
          <h3 class="font-heading text-xl font-bold text-merit-blue dark:text-white mb-4 leading-tight">SLaPB Full-time Courses</h3>
          <p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">{{ t('slapbDesc') }}</p>
          <ul class="space-y-2 text-xs font-bold text-merit-blue/60 dark:text-blue-400/60 uppercase tracking-wide">
            <li>• {{ t('skmLevels') }}</li>
            <li>• {{ t('industryPlacement') }}</li>
          </ul>
        </div>

        <!-- Card 2 -->
        <div class="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:border-merit-orange/30 hover:shadow-2xl transition-all group">
          <div class="w-14 h-14 bg-merit-light dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-merit-blue dark:text-blue-400 mb-6 group-hover:bg-merit-orange group-hover:text-white transition-all">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
          </div>
          <h3 class="font-heading text-xl font-bold text-merit-blue dark:text-white mb-4 leading-tight">PPT Short Courses</h3>
          <p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">{{ t('pptShortDesc') }}</p>
          <ul class="space-y-2 text-xs font-bold text-merit-blue/60 dark:text-blue-400/60 uppercase tracking-wide">
            <li>• {{ t('portfolioCoaching') }}</li>
            <li>• {{ t('nossMapping') }}</li>
          </ul>
        </div>

        <!-- Card 3 -->
        <div class="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:border-merit-orange/30 hover:shadow-2xl transition-all group">
          <div class="w-14 h-14 bg-merit-light dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-merit-blue dark:text-blue-400 mb-6 group-hover:bg-merit-orange group-hover:text-white transition-all">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h3 class="font-heading text-xl font-bold text-merit-blue dark:text-white mb-4 leading-tight">PPA-PPT Assessment</h3>
          <p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">{{ t('ppaDesc') }}</p>
          <ul class="space-y-2 text-xs font-bold text-merit-blue/60 dark:text-blue-400/60 uppercase tracking-wide">
            <li>• {{ t('certifiedAssessors') }}</li>
            <li>• {{ t('standardizedVenue') }}</li>
          </ul>
        </div>

        <!-- Card 4 -->
        <div class="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:border-merit-orange/30 hover:shadow-2xl transition-all group">
          <div class="w-14 h-14 bg-merit-light dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-merit-blue dark:text-blue-400 mb-6 group-hover:bg-merit-orange group-hover:text-white transition-all">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
          </div>
          <h3 class="font-heading text-xl font-bold text-merit-blue dark:text-white mb-4 leading-tight">Expert Consultation</h3>
          <p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">{{ t('consultDesc') }}</p>
          <ul class="space-y-2 text-xs font-bold text-merit-blue/60 dark:text-blue-400/60 uppercase tracking-wide">
            <li>• {{ t('eligibilityChecks') }}</li>
            <li>• {{ t('careerMapping') }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
