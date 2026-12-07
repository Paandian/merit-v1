<script setup>
const content = useSiteContent()
const route = useRoute()
const isOpen = ref(false)
const isScrolled = ref(false)
const menuPanel = ref<HTMLElement | null>(null)

const navItems = computed(() => [
  { label: content.value.nav.programmes, to: '/programmes' },
  { label: content.value.nav.ppa, to: '/programmes/rpel-ppt' },
  { label: content.value.nav.about, to: '/about' },
  { label: content.value.nav.facilities, to: '/facilities' },
  { label: content.value.nav.employers, to: '/employers' },
  { label: content.value.nav.contact, to: '/contact' },
])

const closeMenu = () => {
  isOpen.value = false
}

const toggleMenu = async () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    await nextTick()
    menuPanel.value?.querySelector('a, button')?.focus()
  }
}

const onKeydown = (event) => {
  if (event.key === 'Escape' && isOpen.value) {
    closeMenu()
  }
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 48
}

watch(isOpen, (open) => {
  if (process.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

watch(
  () => route.fullPath,
  () => closeMenu(),
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
  if (process.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': isScrolled }">
    <div class="site-container site-header__inner">
      <NuxtLink to="/" class="brand" @click="closeMenu">
        <img
          src="/images/brand/merit-mark-300.png"
          alt=""
          class="brand__logo"
          width="300"
          height="201"
        />
        <span class="brand__text">
          <strong>Merit Skills Academy</strong>
          <small>Pusat Bertauliah · L02145</small>
        </span>
      </NuxtLink>

      <nav class="site-nav" aria-label="Primary navigation">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/programmes/rpel-ppt" class="btn btn--orange nav-cta">
          {{ content.nav.cta }}
        </NuxtLink>
      </nav>

      <button
        class="menu-button"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="mobile-menu"
        :aria-label="isOpen ? content.nav.close : content.nav.menu"
        @click="toggleMenu"
      >
        <svg v-if="!isOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>

    <Teleport to="body">
      <div v-if="isOpen" id="mobile-menu" class="mobile-menu" role="dialog" aria-modal="true" :aria-label="content.nav.menu">
      <div class="mobile-menu__head">
        <NuxtLink to="/" class="brand" @click="closeMenu">
          <img
            src="/images/brand/merit-mark-300.png"
            alt=""
            class="brand__logo"
            width="300"
            height="201"
          />
          <span class="brand__text">
            <strong>Merit Skills Academy</strong>
            <small>Pusat Bertauliah · L02145</small>
          </span>
        </NuxtLink>
        <button
          class="menu-button"
          type="button"
          :aria-label="content.nav.close"
          @click="closeMenu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      <div ref="menuPanel" class="mobile-menu__body">
        <nav class="mobile-menu__nav" aria-label="Mobile navigation">
          <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" @click="closeMenu">
            {{ item.label }}
          </NuxtLink>
        </nav>

        <NuxtLink to="/programmes/rpel-ppt" class="btn btn--orange mobile-menu__cta" @click="closeMenu">
          {{ content.nav.cta }}
        </NuxtLink>

        <div class="mobile-menu__contact">
          <a href="tel:+6075627290">07-562 7290</a>
          <a href="https://wa.me/60125074241" target="_blank" rel="noopener">012-507 4241 · WhatsApp</a>
          <a href="mailto:operation@merit.edu.my">operation@merit.edu.my</a>
          <span>No. 36A &amp; 38A, Jalan Pulai 22, 81300 Skudai, Johor</span>
        </div>
      </div>
      </div>
    </Teleport>
  </header>
</template>



