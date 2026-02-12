<script setup>
const t = inject('t')
</script>

<template>
  <footer class="bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 pt-24 pb-12 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div class="col-span-full lg:col-span-2">
          <div class="flex items-center gap-4 mb-8">
            <NuxtLink to="/">
              <img src="/images/logo.png" alt="Merit Skills Academy" class="h-12 w-auto hover:scale-105 transition-transform">
            </NuxtLink>
            <span class="font-brand text-3xl text-merit-orange transition-colors">MERIT SKILLS ACADEMY</span>
          </div>
          <p class="text-gray-500 dark:text-gray-400 max-w-sm mb-8 leading-relaxed transition-colors">
            Authorized JPK Training and Assessment Center (PPA-PPT). Dedicated to raising technical competency across Malaysia from our Johor headquarters.
          </p>
          <div class="flex gap-4">
            <a href="#" class="w-10 h-10 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-full flex items-center justify-center text-merit-blue dark:text-blue-400 hover:bg-merit-orange hover:text-white transition-all shadow-sm">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" class="w-10 h-10 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-full flex items-center justify-center text-merit-blue dark:text-blue-400 hover:bg-merit-orange hover:text-white transition-all shadow-sm">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 class="font-heading font-bold text-merit-blue dark:text-white mb-8 transition-colors">Contact Us</h4>
          <ul class="space-y-4 text-gray-500 dark:text-gray-400 text-sm transition-colors">
            <li class="flex gap-3">
              <span class="font-bold text-merit-blue dark:text-blue-400">Address:</span>
              <span>No. 36, 36A & 38A, Jalan Pulai 22, Taman Pulai Utama, 81300 Skudai, Johor</span>
            </li>
            <li class="flex gap-3">
              <span class="font-bold text-merit-blue dark:text-blue-400">Tel:</span>
              <span>07-562 7290</span>
            </li>
            <li class="flex gap-3">
              <span class="font-bold text-merit-blue dark:text-blue-400">Fax:</span>
              <span>07-562 7490</span>
            </li>
            <li class="flex gap-3">
              <span class="font-bold text-merit-blue dark:text-blue-400">HP:</span>
              <span>012-507 4241</span>
            </li>
            <li class="flex gap-3">
              <span class="font-bold text-merit-blue dark:text-blue-400">Email:</span>
              <a href="mailto:operation@merit.edu.my" class="hover:text-merit-orange transition-colors">operation@merit.edu.my</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-heading font-bold text-merit-blue dark:text-white mb-8 transition-colors">Quick Links</h4>
          <ul class="space-y-4 text-gray-500 dark:text-gray-400 text-sm transition-colors">
            <li><NuxtLink to="/about" class="hover:text-merit-orange transition-colors">About Us</NuxtLink></li>
            <li><NuxtLink to="/programs/slapb" class="hover:text-merit-orange transition-colors">SLaPB Programs</NuxtLink></li>
            <li><NuxtLink to="/programs/ppt" class="hover:text-merit-orange transition-colors">PPT Eligibility</NuxtLink></li>
            <li><NuxtLink to="/events" class="hover:text-merit-orange transition-colors">Latest Events</NuxtLink></li>
            <li><NuxtLink to="/contact" class="hover:text-merit-orange transition-colors">Contact Us</NuxtLink></li>
          </ul>
        </div>
      </div>

      <div class="pt-12 border-t border-gray-100 dark:border-slate-800 flex flex-col md:row justify-between items-center gap-4 text-gray-400 text-[10px] font-bold uppercase tracking-widest text-center transition-colors">
        <span>&copy; 2026 Merit Skills Academy Sdn Bhd. (Skudai, Johor)</span>
        <span>Excellence in TVET & RPEL Certification</span>
      </div>
    </div>
  </footer>
</template>
