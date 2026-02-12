<script setup>
const t = inject('t')
const isMobileMenuOpen = ref(false)
const openDropdown = ref(null)

const navLinks = [
  { 
    name: 'about', 
    href: '/about',
    dropdown: [
      { name: 'accreditation', href: '/accreditation' },
      { name: 'events', href: '/events' },
      { name: 'facilities', href: '/infrastructure/facilities' },
      { name: 'resources', href: '/infrastructure/resources' },
    ]
  },
  { 
    name: 'programs', 
    href: '#', 
    dropdown: [
      { name: 'slapb_full', href: '/programs/slapb' },
      { name: 'short_courses', href: '/programs/short-courses' },
      { name: 'ppt_guidance', href: '/programs/ppt' },
    ]
  },
  { 
    name: 'services', 
    href: '#',
    dropdown: [
      { name: 'consultation', href: '/services/consultation' },
      { name: 'career_path', href: '/services/career-path' },
      { name: 'job_opportunity', href: '/services/jobs' },
      { name: 'alumni', href: '/services/alumni' },
    ]
  },
  { name: 'contact', href: '/contact' },
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const toggleDropdown = (name) => {
  if (openDropdown.value === name) {
    openDropdown.value = null
  } else {
    openDropdown.value = name
  }
}

// Close menu on navigation
const closeMenu = () => {
  isMobileMenuOpen.value = false
  openDropdown.value = null
}
</script>

<template>
  <nav class="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800 transition-colors duration-300 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
      <NuxtLink to="/" class="flex items-center gap-4 group" @click="closeMenu">
        <img src="/images/logo.png" alt="Merit Skills Academy Logo" class="h-16 w-auto group-hover:scale-105 transition-transform">
        <div class="flex flex-col border-l border-gray-100 dark:border-slate-800 pl-4">
          <span class="font-brand text-2xl leading-none text-merit-orange">MERIT SKILLS</span>
          <span class="font-brand text-xs tracking-wider text-merit-orange">ACADEMY SDN BHD</span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <div class="hidden xl:flex items-center gap-8 font-nav-f text-[13px] font-semibold text-merit-blue dark:text-gray-300 uppercase tracking-wider">
        <div v-for="link in navLinks" :key="link.name" class="relative group">
          <template v-if="link.dropdown">
            <button 
              @click="toggleDropdown(link.name)"
              class="nav-link nav-link-light dark:nav-link-dark flex items-center gap-1 py-4"
            >
              <span class="nav-link-text">{{ t(link.name) }}</span>
              <svg class="w-3.5 h-3.5 transition-transform duration-200 relative z-10" :class="{ 'rotate-180': openDropdown === link.name }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <!-- Dropdown Menu -->
            <div 
              class="absolute top-full left-0 w-64 bg-white dark:bg-slate-900 shadow-xl border border-gray-100 dark:border-slate-800 rounded-xl overflow-hidden py-2 transition-all duration-200"
              :class="openDropdown === link.name ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'"
            >
              <NuxtLink 
                v-for="sub in link.dropdown" 
                :key="sub.name" 
                :to="sub.href"
                class="block px-6 py-3 font-nav-f text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-merit-orange transition-colors capitalize"
                @click="openDropdown = null"
              >
                {{ t(sub.name) }}
              </NuxtLink>
            </div>
          </template>
          <NuxtLink 
            v-else 
            :to="link.href" 
            class="nav-link nav-link-light dark:nav-link-dark py-4 inline-flex"
          >
            <span class="nav-link-text">{{ t(link.name) }}</span>
          </NuxtLink>
        </div>
        <NuxtLink to="/#consultation" class="ml-4 px-6 py-3 bg-merit-orange text-white rounded-lg font-nav-f font-bold uppercase tracking-wider hover:bg-orange-600 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md shadow-orange-500/20">
          {{ t('enroll') }}
        </NuxtLink>
      </div>

      <!-- Mobile Menu Button -->
      <button @click="toggleMobileMenu" class="xl:hidden p-2 text-merit-blue dark:text-white" aria-label="Toggle Menu">
        <svg v-if="!isMobileMenuOpen" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        <svg v-else class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    </div>

    <!-- Mobile Slide-in Menu -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform translate-x-full"
      enter-to-class="transform translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-x-0"
      leave-to-class="transform translate-x-full"
    >
      <div v-if="isMobileMenuOpen" class="fixed inset-0 z-[100] xl:hidden">
        <!-- Backdrop -->
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" @click="closeMenu"></div>
        
        <!-- Menu Content -->
        <div class="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-slate-950 shadow-2xl flex flex-col z-[101]">
          <div class="flex items-center justify-between p-6 border-b border-gray-100 dark:border-slate-800">
            <span class="font-brand text-merit-orange text-xl">NAVIGATION</span>
            <button @click="closeMenu" class="p-2 text-gray-500 hover:text-merit-orange transition-colors">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div class="flex-1 overflow-y-auto p-6">
            <div class="flex flex-col gap-2">
              <div v-for="link in navLinks" :key="link.name" class="flex flex-col">
                <template v-if="link.dropdown">
                  <button 
                    @click="toggleDropdown(link.name)"
                    class="flex items-center justify-between py-4 text-lg font-nav-f font-semibold text-merit-blue dark:text-white uppercase tracking-wider border-b border-gray-50 dark:border-slate-900"
                  >
                    {{ t(link.name) }}
                    <svg class="w-5 h-5 transition-transform" :class="{ 'rotate-180': openDropdown === link.name }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <div v-show="openDropdown === link.name" class="bg-gray-50 dark:bg-slate-900/50 rounded-xl mt-2 overflow-hidden flex flex-col">
                    <NuxtLink 
                      v-for="sub in link.dropdown" 
                      :key="sub.name" 
                      :to="sub.href"
                      class="px-6 py-4 font-nav-f text-gray-600 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-slate-800 last:border-0"
                      @click="closeMenu"
                    >
                      {{ t(sub.name) }}
                    </NuxtLink>
                  </div>
                </template>
                <NuxtLink 
                  v-else 
                  :to="link.href" 
                  @click="closeMenu" 
                  class="py-4 text-lg font-nav-f font-semibold text-merit-blue dark:text-white uppercase tracking-wider border-b border-gray-50 dark:border-slate-900"
                >
                  {{ t(link.name) }}
                </NuxtLink>
              </div>
            </div>
            
            <NuxtLink to="/#consultation" @click="closeMenu" class="mt-8 block w-full bg-merit-orange text-white px-6 py-5 rounded-2xl text-center font-nav-f font-bold text-lg shadow-xl shadow-orange-500/20 active:scale-95 transition-transform">
              {{ t('enroll') }}
            </NuxtLink>
          </div>

          <div class="p-8 border-t border-gray-100 dark:border-slate-800 text-center bg-gray-50/50 dark:bg-slate-900/20">
            <img src="/images/logo.png" alt="Merit Skills" class="h-12 w-auto mx-auto mb-4 opacity-50">
            <p class="text-[10px] text-gray-400 uppercase tracking-widest font-bold">&copy; 2026 Merit Skills Academy</p>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
/* Variant F: Background slide-up fill */
.nav-link {
  position: relative;
  overflow: hidden;
  padding-left: 8px;
  padding-right: 8px;
  cursor: pointer;
}
.nav-link-text {
  position: relative;
  z-index: 10;
  transition: color 0.3s ease;
}
.nav-link::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 0;
  border-radius: 4px;
  transition: height 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  z-index: 0;
}

/* Light mode hover background */
.nav-link-light::before {
  background-color: rgba(240, 88, 34, 0.1);
}

/* Dark mode hover background — lighter shade for visibility */
:deep(.dark) .nav-link::before,
.dark .nav-link::before {
  background-color: rgba(240, 88, 34, 0.2);
}

.nav-link:hover::before {
  height: 75%;
}
.nav-link:hover .nav-link-text {
  color: #F05822;
}
</style>
