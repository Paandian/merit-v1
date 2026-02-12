<script setup>
const t = inject('t')
</script>

<template>
  <section id="about" class="py-24 bg-merit-light/50 dark:bg-slate-900/50 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div class="bg-white dark:bg-slate-900 p-2 rounded-3xl shadow-2xl relative transition-colors">
          <img src="https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&q=80&w=800" class="rounded-2xl" alt="Training Center">
          <div class="absolute -bottom-8 -right-8 bg-merit-blue p-8 rounded-2xl text-white shadow-xl hidden md:block">
            <div class="text-sm font-bold opacity-60 uppercase mb-2">Established Since</div>
            <div class="text-3xl font-heading font-bold">2009</div>
          </div>
        </div>
        
        <div>
          <span class="text-merit-orange font-bold text-sm tracking-widest uppercase mb-4 block">Merit Skills Academy Sdn Bhd</span>
          <h2 class="font-heading text-4xl lg:text-5xl font-bold text-merit-blue dark:text-white mb-8 leading-tight">{{ t('aboutTitle') }}</h2>
          <p class="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            {{ t('aboutText') }}
          </p>
          <div class="grid sm:grid-cols-2 gap-6 mb-10">
            <div class="flex gap-3">
              <div class="w-6 h-6 bg-merit-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-merit-orange" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
              </div>
              <span class="text-sm font-semibold text-merit-blue dark:text-gray-300">Authorized PPA-PPT</span>
            </div>
            <div class="flex gap-3">
              <div class="w-6 h-6 bg-merit-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-merit-orange" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
              </div>
              <span class="text-sm font-semibold text-merit-blue dark:text-gray-300">Industry Expert Trainers</span>
            </div>
            <div class="flex gap-3">
              <div class="w-6 h-6 bg-merit-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-merit-orange" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
              </div>
              <span class="text-sm font-semibold text-merit-blue dark:text-gray-300">HRD Corp Claimable</span>
            </div>
            <div class="flex gap-3">
              <div class="w-6 h-6 bg-merit-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-merit-orange" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
              </div>
              <span class="text-sm font-semibold text-merit-blue dark:text-gray-300">98% Career Placement</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
