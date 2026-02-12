<script setup>
const t = inject('t')

// Original nav structure (Variants A–C)
const navLinks = [
  { name: 'about', href: '/about' },
  { name: 'accreditation', href: '/accreditation' },
  { name: 'programs', href: '#' },
  { name: 'services', href: '#' },
  { name: 'infrastructure', href: '#' },
  { name: 'events', href: '/events' },
  { name: 'contact', href: '/contact' },
]

// Restructured nav (Variants D–F): fewer top-level items, About Us has dropdown
const navLinksV2 = [
  {
    label: 'About Us',
    hasDropdown: true,
    children: ['Accreditation', 'Events', 'Infrastructure'],
  },
  { label: 'Programs', hasDropdown: true, children: ['Full-time Courses (SLaPB)', 'Short Courses', 'PPT Guidance'] },
  { label: 'Services', hasDropdown: true, children: ['Consultation', 'Career Path', 'Job Opportunity', 'Alumni'] },
  { label: 'Contact', hasDropdown: false },
]

const openDropdownD = ref(null)
const openDropdownE = ref(null)
const openDropdownF = ref(null)

const toggleDrop = (refObj, name) => {
  refObj.value = refObj.value === name ? null : name
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-900 py-16 px-4">
    <div class="max-w-6xl mx-auto">

      <!-- Page Header -->
      <div class="mb-16 text-center">
        <h1 class="text-4xl font-heading font-bold text-merit-blue dark:text-white mb-4">Navigation Design Variants</h1>
        <p class="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Six font + hover-effect combinations for the main navigation menu. 
          Variants A&ndash;C use the original nav structure. Variants D&ndash;F use a consolidated structure 
          where About Us contains Events, Infrastructure, and Accreditation as sub-items.
        </p>
      </div>

      <!-- ============================================ -->
      <!-- VARIANT A — Raleway + Underline Slide-in     -->
      <!-- ============================================ -->
      <section class="mb-20">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-merit-blue text-white rounded-full">Variant A</span>
          <h2 class="mt-3 text-2xl font-heading font-bold text-gray-800 dark:text-white">Raleway &mdash; Underline Slide-in</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Elegant geometric sans-serif with a premium hospitality feel. Orange underline animates from left on hover.</p>
        </div>

        <!-- Light Preview -->
        <div class="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-4">
          <div class="bg-white px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-7">
              <a
                v-for="link in navLinks"
                :key="'a-light-' + link.name"
                href="#"
                class="variant-a-link font-nav-a text-[13px] font-semibold text-merit-blue uppercase tracking-wider relative py-1"
                @click.prevent
              >
                {{ t(link.name) }}
                <span class="variant-a-underline"></span>
              </a>
              <span class="ml-4 px-5 py-2.5 bg-merit-orange text-white rounded-lg text-[13px] font-nav-a font-bold uppercase tracking-wider shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-600 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                {{ t('enroll') }}
              </span>
            </div>
          </div>
        </div>

        <!-- Dark Preview -->
        <div class="rounded-2xl border border-slate-700 overflow-hidden">
          <div class="bg-slate-950 px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-7">
              <a
                v-for="link in navLinks"
                :key="'a-dark-' + link.name"
                href="#"
                class="variant-a-link font-nav-a text-[13px] font-semibold text-gray-300 uppercase tracking-wider relative py-1"
                @click.prevent
              >
                {{ t(link.name) }}
                <span class="variant-a-underline"></span>
              </a>
              <span class="ml-4 px-5 py-2.5 bg-merit-orange text-white rounded-lg text-[13px] font-nav-a font-bold uppercase tracking-wider shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-500 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                {{ t('enroll') }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================ -->
      <!-- VARIANT B — Oswald + Background Pill Fill    -->
      <!-- ============================================ -->
      <section class="mb-20">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-merit-orange text-white rounded-full">Variant B</span>
          <h2 class="mt-3 text-2xl font-heading font-bold text-gray-800 dark:text-white">Oswald &mdash; Background Pill Fill</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Bold condensed sans-serif with strong authority. A subtle rounded pill background fades in behind the text on hover.</p>
        </div>

        <!-- Light Preview -->
        <div class="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-4">
          <div class="bg-white px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-5">
              <a
                v-for="link in navLinks"
                :key="'b-light-' + link.name"
                href="#"
                class="font-nav-b text-[13px] font-medium text-merit-blue uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-300 hover:bg-merit-blue/10 hover:text-merit-blue"
                @click.prevent
              >
                {{ t(link.name) }}
              </a>
              <span class="ml-3 px-5 py-2.5 bg-merit-orange text-white rounded-full text-[13px] font-nav-b font-medium uppercase tracking-widest shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-600 hover:shadow-lg hover:scale-105 transition-all">
                {{ t('enroll') }}
              </span>
            </div>
          </div>
        </div>

        <!-- Dark Preview -->
        <div class="rounded-2xl border border-slate-700 overflow-hidden">
          <div class="bg-slate-950 px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-5">
              <a
                v-for="link in navLinks"
                :key="'b-dark-' + link.name"
                href="#"
                class="font-nav-b text-[13px] font-medium text-gray-300 uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-300 hover:bg-merit-orange/15 hover:text-merit-orange"
                @click.prevent
              >
                {{ t(link.name) }}
              </a>
              <span class="ml-3 px-5 py-2.5 bg-merit-orange text-white rounded-full text-[13px] font-nav-b font-medium uppercase tracking-widest shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-500 hover:shadow-lg hover:scale-105 transition-all">
                {{ t('enroll') }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================ -->
      <!-- VARIANT C — Playfair Display + Spacing Expand -->
      <!-- ============================================ -->
      <section class="mb-20">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 rounded-full">Variant C</span>
          <h2 class="mt-3 text-2xl font-heading font-bold text-gray-800 dark:text-white">Playfair Display &mdash; Letter-spacing Expand</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Refined high-contrast serif evoking culinary sophistication. Text breathes outward with letter-spacing expansion and orange color shift on hover.</p>
        </div>

        <!-- Light Preview -->
        <div class="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-4">
          <div class="bg-white px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-6">
              <a
                v-for="link in navLinks"
                :key="'c-light-' + link.name"
                href="#"
                class="variant-c-link font-nav-c text-[13.5px] font-semibold text-merit-blue uppercase"
                @click.prevent
              >
                {{ t(link.name) }}
              </a>
              <span class="ml-4 px-5 py-2.5 bg-merit-orange text-white rounded-lg text-[13px] font-nav-c font-bold uppercase shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-600 hover:shadow-lg hover:-translate-y-0.5 transition-all border border-merit-orange hover:border-orange-600">
                {{ t('enroll') }}
              </span>
            </div>
          </div>
        </div>

        <!-- Dark Preview -->
        <div class="rounded-2xl border border-slate-700 overflow-hidden">
          <div class="bg-slate-950 px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-6">
              <a
                v-for="link in navLinks"
                :key="'c-dark-' + link.name"
                href="#"
                class="variant-c-link font-nav-c text-[13.5px] font-semibold text-gray-300 uppercase"
                @click.prevent
              >
                {{ t(link.name) }}
              </a>
              <span class="ml-4 px-5 py-2.5 bg-merit-orange text-white rounded-lg text-[13px] font-nav-c font-bold uppercase shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-500 hover:shadow-lg hover:-translate-y-0.5 transition-all border border-merit-orange hover:border-orange-500">
                {{ t('enroll') }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Divider between old and new variants -->
      <div class="mb-20 flex items-center gap-4">
        <div class="flex-1 h-px bg-gradient-to-r from-transparent via-merit-blue/30 to-transparent dark:via-merit-accent/30"></div>
        <span class="text-xs font-bold uppercase tracking-widest text-merit-blue dark:text-merit-accent px-4">Consolidated Navigation Structure</span>
        <div class="flex-1 h-px bg-gradient-to-r from-transparent via-merit-blue/30 to-transparent dark:via-merit-accent/30"></div>
      </div>

      <div class="mb-12 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 rounded-xl p-6">
        <h3 class="font-heading font-bold text-gray-800 dark:text-white mb-2">Structural changes in D&ndash;F</h3>
        <ul class="text-sm text-gray-600 dark:text-gray-400 space-y-1 list-disc list-inside">
          <li><strong>About Us</strong> now contains: Accreditation, Events, Infrastructure (as dropdown children)</li>
          <li><strong>Contact Us</strong> shortened to <strong>Contact</strong></li>
          <li>More spacing between logo and first nav item</li>
          <li>Only 4 top-level items &rarr; cleaner, more breathable layout</li>
        </ul>
      </div>

      <!-- ============================================ -->
      <!-- VARIANT D — Montserrat + Border-bottom Grow  -->
      <!-- ============================================ -->
      <section class="mb-20">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-emerald-600 text-white rounded-full">Variant D</span>
          <h2 class="mt-3 text-2xl font-heading font-bold text-gray-800 dark:text-white">Montserrat &mdash; Center-out Underline</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Versatile geometric sans-serif with excellent readability. An orange underline grows from center outward on hover. Dropdown arrows indicate sub-menus.</p>
        </div>

        <!-- Light Preview -->
        <div class="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-4">
          <div class="bg-white px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-8 ml-16">
              <div v-for="link in navLinksV2" :key="'d-light-' + link.label" class="relative">
                <button
                  v-if="link.hasDropdown"
                  class="variant-d-link font-nav-d text-[13px] font-semibold text-merit-blue uppercase tracking-wide flex items-center gap-1 py-1"
                  @click="toggleDrop(openDropdownD, link.label)"
                >
                  {{ link.label }}
                  <svg class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': openDropdownD === link.label }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
                  <span class="variant-d-underline"></span>
                </button>
                <a
                  v-else
                  href="#"
                  class="variant-d-link font-nav-d text-[13px] font-semibold text-merit-blue uppercase tracking-wide py-1"
                  @click.prevent
                >
                  {{ link.label }}
                  <span class="variant-d-underline"></span>
                </a>
                <!-- Dropdown panel -->
                <div
                  v-if="link.hasDropdown && openDropdownD === link.label"
                  class="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl border border-gray-100 rounded-xl overflow-hidden py-2 z-50"
                >
                  <a v-for="child in link.children" :key="child" href="#" class="block px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-merit-orange transition-colors font-nav-d" @click.prevent>{{ child }}</a>
                </div>
              </div>
              <span class="ml-4 px-5 py-2.5 bg-merit-orange text-white rounded-lg text-[13px] font-nav-d font-bold uppercase tracking-wide shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-600 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                Enroll Now
              </span>
            </div>
          </div>
        </div>

        <!-- Dark Preview -->
        <div class="rounded-2xl border border-slate-700 overflow-hidden">
          <div class="bg-slate-950 px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-8 ml-16">
              <div v-for="link in navLinksV2" :key="'d-dark-' + link.label" class="relative">
                <button
                  v-if="link.hasDropdown"
                  class="variant-d-link font-nav-d text-[13px] font-semibold text-gray-300 uppercase tracking-wide flex items-center gap-1 py-1"
                  @click="toggleDrop(openDropdownD, link.label)"
                >
                  {{ link.label }}
                  <svg class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': openDropdownD === link.label }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
                  <span class="variant-d-underline"></span>
                </button>
                <a
                  v-else
                  href="#"
                  class="variant-d-link font-nav-d text-[13px] font-semibold text-gray-300 uppercase tracking-wide py-1"
                  @click.prevent
                >
                  {{ link.label }}
                  <span class="variant-d-underline"></span>
                </a>
                <div
                  v-if="link.hasDropdown && openDropdownD === link.label"
                  class="absolute top-full left-0 mt-2 w-56 bg-slate-900 shadow-xl border border-slate-800 rounded-xl overflow-hidden py-2 z-50"
                >
                  <a v-for="child in link.children" :key="child" href="#" class="block px-5 py-2.5 text-sm text-gray-400 hover:bg-slate-800 hover:text-merit-orange transition-colors font-nav-d" @click.prevent>{{ child }}</a>
                </div>
              </div>
              <span class="ml-4 px-5 py-2.5 bg-merit-orange text-white rounded-lg text-[13px] font-nav-d font-bold uppercase tracking-wide shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-500 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                Enroll Now
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================ -->
      <!-- VARIANT E — Lora + Glow Shadow               -->
      <!-- ============================================ -->
      <section class="mb-20">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-purple-600 text-white rounded-full">Variant E</span>
          <h2 class="mt-3 text-2xl font-heading font-bold text-gray-800 dark:text-white">Lora &mdash; Orange Glow Shadow</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Contemporary serif with calligraphic warmth -- ideal for culinary branding. A warm orange text-shadow glow appears on hover, giving a candle-lit ambiance.</p>
        </div>

        <!-- Light Preview -->
        <div class="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-4">
          <div class="bg-white px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-8 ml-16">
              <div v-for="link in navLinksV2" :key="'e-light-' + link.label" class="relative">
                <button
                  v-if="link.hasDropdown"
                  class="variant-e-link font-nav-e text-[14px] font-semibold text-merit-blue uppercase tracking-wider flex items-center gap-1 py-1"
                  @click="toggleDrop(openDropdownE, link.label)"
                >
                  {{ link.label }}
                  <svg class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': openDropdownE === link.label }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <a
                  v-else
                  href="#"
                  class="variant-e-link font-nav-e text-[14px] font-semibold text-merit-blue uppercase tracking-wider py-1"
                  @click.prevent
                >
                  {{ link.label }}
                </a>
                <div
                  v-if="link.hasDropdown && openDropdownE === link.label"
                  class="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl border border-gray-100 rounded-xl overflow-hidden py-2 z-50"
                >
                  <a v-for="child in link.children" :key="child" href="#" class="block px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-merit-orange transition-colors font-nav-e" @click.prevent>{{ child }}</a>
                </div>
              </div>
              <span class="ml-4 px-6 py-2.5 bg-merit-orange text-white rounded-xl text-[13px] font-nav-e font-bold uppercase tracking-wider shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all">
                Enroll Now
              </span>
            </div>
          </div>
        </div>

        <!-- Dark Preview -->
        <div class="rounded-2xl border border-slate-700 overflow-hidden">
          <div class="bg-slate-950 px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-8 ml-16">
              <div v-for="link in navLinksV2" :key="'e-dark-' + link.label" class="relative">
                <button
                  v-if="link.hasDropdown"
                  class="variant-e-link-dark font-nav-e text-[14px] font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1 py-1"
                  @click="toggleDrop(openDropdownE, link.label)"
                >
                  {{ link.label }}
                  <svg class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': openDropdownE === link.label }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <a
                  v-else
                  href="#"
                  class="variant-e-link-dark font-nav-e text-[14px] font-semibold text-gray-300 uppercase tracking-wider py-1"
                  @click.prevent
                >
                  {{ link.label }}
                </a>
                <div
                  v-if="link.hasDropdown && openDropdownE === link.label"
                  class="absolute top-full left-0 mt-2 w-56 bg-slate-900 shadow-xl border border-slate-800 rounded-xl overflow-hidden py-2 z-50"
                >
                  <a v-for="child in link.children" :key="child" href="#" class="block px-5 py-2.5 text-sm text-gray-400 hover:bg-slate-800 hover:text-merit-orange transition-colors font-nav-e" @click.prevent>{{ child }}</a>
                </div>
              </div>
              <span class="ml-4 px-6 py-2.5 bg-merit-orange text-white rounded-xl text-[13px] font-nav-e font-bold uppercase tracking-wider shadow-md shadow-orange-500/20 cursor-pointer hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all">
                Enroll Now
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================ -->
      <!-- VARIANT F — Inter + Bottom Border Slide-up    -->
      <!-- ============================================ -->
      <section class="mb-20">
        <div class="mb-6">
          <span class="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest bg-sky-600 text-white rounded-full">Variant F</span>
          <h2 class="mt-3 text-2xl font-heading font-bold text-gray-800 dark:text-white">Inter &mdash; Background Slide-up Fill</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Industry-standard UI sans-serif with crisp rendering at all sizes. A colored background slides up from the bottom behind the text on hover, creating a highlight-marker effect.</p>
        </div>

        <!-- Light Preview -->
        <div class="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-4">
          <div class="bg-white px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-8 ml-16">
              <div v-for="link in navLinksV2" :key="'f-light-' + link.label" class="relative">
                <button
                  v-if="link.hasDropdown"
                  class="variant-f-link variant-f-link-light font-nav-f text-[13px] font-semibold text-merit-blue uppercase tracking-wider flex items-center gap-1"
                  @click="toggleDrop(openDropdownF, link.label)"
                >
                  <span class="variant-f-text">{{ link.label }}</span>
                  <svg class="w-3.5 h-3.5 transition-transform duration-200 relative z-10" :class="{ 'rotate-180': openDropdownF === link.label }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <a
                  v-else
                  href="#"
                  class="variant-f-link variant-f-link-light font-nav-f text-[13px] font-semibold text-merit-blue uppercase tracking-wider"
                  @click.prevent
                >
                  <span class="variant-f-text">{{ link.label }}</span>
                </a>
                <div
                  v-if="link.hasDropdown && openDropdownF === link.label"
                  class="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl border border-gray-100 rounded-xl overflow-hidden py-2 z-50"
                >
                  <a v-for="child in link.children" :key="child" href="#" class="block px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-merit-orange transition-colors font-nav-f" @click.prevent>{{ child }}</a>
                </div>
              </div>
              <span class="ml-4 px-5 py-2.5 bg-merit-blue text-white rounded-lg text-[13px] font-nav-f font-bold uppercase tracking-wider shadow-md shadow-blue-900/20 cursor-pointer hover:bg-blue-800 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                Enroll Now
              </span>
            </div>
          </div>
        </div>

        <!-- Dark Preview -->
        <div class="rounded-2xl border border-slate-700 overflow-hidden">
          <div class="bg-slate-950 px-8 h-20 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-merit-orange/10 flex items-center justify-center">
                <span class="font-brand text-merit-orange text-sm font-bold">M</span>
              </div>
              <span class="font-brand text-lg text-merit-orange">MERIT SKILLS</span>
            </div>
            <div class="flex items-center gap-8 ml-16">
              <div v-for="link in navLinksV2" :key="'f-dark-' + link.label" class="relative">
                <button
                  v-if="link.hasDropdown"
                  class="variant-f-link variant-f-link-dark font-nav-f text-[13px] font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1"
                  @click="toggleDrop(openDropdownF, link.label)"
                >
                  <span class="variant-f-text">{{ link.label }}</span>
                  <svg class="w-3.5 h-3.5 transition-transform duration-200 relative z-10" :class="{ 'rotate-180': openDropdownF === link.label }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <a
                  v-else
                  href="#"
                  class="variant-f-link variant-f-link-dark font-nav-f text-[13px] font-semibold text-gray-300 uppercase tracking-wider"
                  @click.prevent
                >
                  <span class="variant-f-text">{{ link.label }}</span>
                </a>
                <div
                  v-if="link.hasDropdown && openDropdownF === link.label"
                  class="absolute top-full left-0 mt-2 w-56 bg-slate-900 shadow-xl border border-slate-800 rounded-xl overflow-hidden py-2 z-50"
                >
                  <a v-for="child in link.children" :key="child" href="#" class="block px-5 py-2.5 text-sm text-gray-400 hover:bg-slate-800 hover:text-merit-orange transition-colors font-nav-f" @click.prevent>{{ child }}</a>
                </div>
              </div>
              <span class="ml-4 px-5 py-2.5 bg-merit-accent text-white rounded-lg text-[13px] font-nav-f font-bold uppercase tracking-wider shadow-md shadow-blue-500/20 cursor-pointer hover:bg-blue-500 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                Enroll Now
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Comparison Notes -->
      <section class="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-gray-200 dark:border-slate-700">
        <h3 class="text-lg font-heading font-bold text-gray-800 dark:text-white mb-4">Comparison Notes</h3>
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-200 dark:border-slate-700 text-left">
              <th class="py-3 pr-4 font-semibold text-gray-600 dark:text-gray-300">Variant</th>
              <th class="py-3 pr-4 font-semibold text-gray-600 dark:text-gray-300">Font</th>
              <th class="py-3 pr-4 font-semibold text-gray-600 dark:text-gray-300">Hover Effect</th>
              <th class="py-3 font-semibold text-gray-600 dark:text-gray-300">Best For</th>
            </tr>
          </thead>
          <tbody class="text-gray-600 dark:text-gray-400">
            <tr class="border-b border-gray-100 dark:border-slate-700/50">
              <td class="py-3 pr-4 font-bold text-merit-blue dark:text-merit-accent">A &mdash; Raleway</td>
              <td class="py-3 pr-4">Geometric sans-serif, elegant weight distribution</td>
              <td class="py-3 pr-4">Orange underline slides in from left</td>
              <td class="py-3">Clean, modern hospitality branding</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-slate-700/50">
              <td class="py-3 pr-4 font-bold text-merit-orange">B &mdash; Oswald</td>
              <td class="py-3 pr-4">Condensed sans-serif, strong and compact</td>
              <td class="py-3 pr-4">Rounded pill background fades in</td>
              <td class="py-3">Bold, authoritative institutional feel</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-slate-700/50">
              <td class="py-3 pr-4 font-bold text-gray-800 dark:text-white">C &mdash; Playfair Display</td>
              <td class="py-3 pr-4">High-contrast serif, refined and classic</td>
              <td class="py-3 pr-4">Letter-spacing expands + color shifts to orange</td>
              <td class="py-3">Culinary sophistication and premium dining</td>
            </tr>
            <tr class="border-b border-gray-200 dark:border-slate-600">
              <td colspan="4" class="py-2 text-[10px] font-bold uppercase tracking-widest text-merit-blue dark:text-merit-accent">Consolidated Nav Structure (D&ndash;F)</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-slate-700/50">
              <td class="py-3 pr-4 font-bold text-emerald-600">D &mdash; Montserrat</td>
              <td class="py-3 pr-4">Versatile geometric sans-serif, excellent readability</td>
              <td class="py-3 pr-4">Orange underline grows from center outward</td>
              <td class="py-3">Professional, balanced institutional identity</td>
            </tr>
            <tr class="border-b border-gray-100 dark:border-slate-700/50">
              <td class="py-3 pr-4 font-bold text-purple-600">E &mdash; Lora</td>
              <td class="py-3 pr-4">Contemporary serif with calligraphic warmth</td>
              <td class="py-3 pr-4">Orange text-shadow glow effect (candle-lit)</td>
              <td class="py-3">Warm culinary branding, restaurant-grade elegance</td>
            </tr>
            <tr>
              <td class="py-3 pr-4 font-bold text-sky-600">F &mdash; Inter</td>
              <td class="py-3 pr-4">Industry-standard UI sans-serif, crisp at all sizes</td>
              <td class="py-3 pr-4">Background slides up from bottom (highlighter effect)</td>
              <td class="py-3">Modern tech-forward, clean and minimal</td>
            </tr>
          </tbody>
        </table>
      </section>

    </div>
  </div>
</template>

<style scoped>
/* ---- VARIANT A: Underline slide-in ---- */
.variant-a-link {
  display: inline-block;
}
.variant-a-underline {
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #F05822;
  border-radius: 999px;
  transition: width 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.variant-a-link:hover .variant-a-underline {
  width: 100%;
}
.variant-a-link:hover {
  color: #F05822;
  transition: color 0.3s ease;
}

/* ---- VARIANT C: Letter-spacing expand ---- */
.variant-c-link {
  letter-spacing: 0.05em;
  transition: letter-spacing 0.4s cubic-bezier(0.25, 0.8, 0.25, 1),
              color 0.3s ease;
}
.variant-c-link:hover {
  letter-spacing: 0.18em;
  color: #F05822;
}

/* ---- VARIANT D: Center-out underline ---- */
.variant-d-link {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.variant-d-underline {
  position: absolute;
  bottom: -4px;
  left: 50%;
  width: 0;
  height: 2px;
  background-color: #F05822;
  border-radius: 999px;
  transform: translateX(-50%);
  transition: width 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.variant-d-link:hover .variant-d-underline {
  width: 100%;
}
.variant-d-link:hover {
  color: #F05822;
  transition: color 0.3s ease;
}

/* ---- VARIANT E: Orange glow shadow ---- */
.variant-e-link {
  transition: color 0.3s ease, text-shadow 0.3s ease;
}
.variant-e-link:hover {
  color: #F05822;
  text-shadow: 0 0 8px rgba(240, 88, 34, 0.4), 0 0 20px rgba(240, 88, 34, 0.15);
}
.variant-e-link-dark {
  transition: color 0.3s ease, text-shadow 0.3s ease;
}
.variant-e-link-dark:hover {
  color: #F05822;
  text-shadow: 0 0 10px rgba(240, 88, 34, 0.5), 0 0 30px rgba(240, 88, 34, 0.25);
}

/* ---- VARIANT F: Background slide-up fill ---- */
.variant-f-link {
  position: relative;
  overflow: hidden;
  padding: 4px 8px;
  cursor: pointer;
}
.variant-f-text {
  position: relative;
  z-index: 10;
  transition: color 0.3s ease;
}
.variant-f-link::before {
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
.variant-f-link-light::before {
  background-color: rgba(240, 88, 34, 0.1);
}
.variant-f-link-dark::before {
  background-color: rgba(240, 88, 34, 0.15);
}
.variant-f-link:hover::before {
  height: 100%;
}
.variant-f-link:hover .variant-f-text {
  color: #F05822;
}
</style>
