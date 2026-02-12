<script setup>
const t = inject('t')
</script>

<template>
  <header class="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-48 bg-white dark:bg-slate-950 hero-pattern transition-colors duration-300">
    <!-- Glow Effect in Dark Mode -->
    <div class="absolute top-0 left-0 w-full h-full pointer-events-none hidden dark:block overflow-hidden">
      <div class="absolute -top-[20%] -left-[10%] w-[50%] h-[70%] bg-merit-blue/20 blur-[120px] rounded-full"></div>
      <div class="absolute top-[20%] left-[40%] w-[40%] h-[60%] bg-merit-orange/10 blur-[100px] rounded-full"></div>
    </div>

    <div class="max-w-7xl mx-auto px-4 relative z-10">
      <div class="flex flex-col lg:flex-row items-center gap-12">
        <div class="lg:w-2/3 text-center lg:text-left">
          <h1 class="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold text-merit-blue dark:text-white leading-tight mb-8">
            {{ t('tagline') }} <br>
            <span class="text-merit-orange underline decoration-merit-blue/10 dark:decoration-orange-500/30">{{ t('certified') }}</span>
          </h1>
          <p class="text-lg lg:text-xl text-gray-600 dark:text-gray-400 mb-10 mx-auto lg:mx-0 max-w-xl leading-relaxed">
            {{ t('heroText') }}
          </p>
          <div class="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a href="#consultation" class="bg-merit-blue dark:bg-merit-orange text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-merit-orange dark:hover:bg-orange-600 transition-all shadow-xl shadow-blue-900/10 dark:shadow-orange-950/20 flex items-center justify-center gap-2">
              {{ t('pptBtn') }}
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </a>
            <a href="#courses" class="bg-white dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 text-merit-blue dark:text-white px-10 py-5 rounded-lg font-bold text-lg hover:border-merit-orange dark:hover:border-merit-orange dark:hover:bg-slate-700 transition-all flex items-center justify-center">
              {{ t('slapbBtn') }}
            </a>
          </div>

          <div class="mt-16 flex flex-wrap justify-center lg:justify-start gap-8 border-t border-gray-100 dark:border-slate-800 pt-8">
            <div class="flex flex-col">
              <span class="text-3xl font-bold text-merit-blue dark:text-blue-400">15+</span>
              <span class="text-xs uppercase font-bold tracking-widest text-gray-400">Years Excellence</span>
            </div>
            <div class="flex flex-col">
              <span class="text-3xl font-bold text-merit-blue dark:text-blue-400">JPK</span>
              <span class="text-xs uppercase font-bold tracking-widest text-gray-400">Accredited Center</span>
            </div>
            <div class="flex flex-col">
              <span class="text-3xl font-bold text-merit-blue dark:text-blue-400">100%</span>
              <span class="text-xs uppercase font-bold tracking-widest text-gray-400">Passing Rate</span>
            </div>
          </div>
        </div>

        <!-- Hero Image for Mobile/Tablet -->
        <div class="lg:hidden w-full max-w-md mx-auto relative">
          <div class="absolute inset-0 border-4 border-merit-orange/20 rounded-full animate-ping"></div>
          <img src="/images/hero-right.png" alt="Success at Merit Skills Academy" class="relative z-10 w-full aspect-square object-cover rounded-full border-8 border-white dark:border-slate-800 shadow-2xl">
        </div>
      </div>
    </div>

    <!-- Hero Image Desktop Only -->
    <div class="absolute right-0 top-0 w-1/3 h-full hidden lg:block">
      <div class="w-full h-full bg-merit-orange skew-x-[-15deg] origin-top translate-x-1/4 opacity-10"></div>
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="relative w-[450px] h-[450px] translate-x-12">
          <div class="absolute inset-0 border-4 border-merit-orange/20 rounded-full animate-ping"></div>
          <img src="/images/hero-right.png" alt="Success at Merit Skills Academy" class="relative z-10 w-full h-full object-cover rounded-full border-8 border-white dark:border-slate-800 shadow-2xl">
        </div>
      </div>
    </div>
  </header>
</template>
