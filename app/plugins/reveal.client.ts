export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.classList.add('reveal', 'is-visible')
        return
      }

      el.classList.add('reveal')
      if (binding.value?.delay) {
        el.style.transitionDelay = `${binding.value.delay}ms`
      }

      let observer: IntersectionObserver
      const show = () => {
        el.classList.add('is-visible')
        observer?.unobserve(el)
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              show()
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      )

      observer.observe(el)

      // Elements already in view should not wait for the observer's first tick.
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          show()
        }
      })

      ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver = observer
    },
    unmounted(el: HTMLElement & { _revealObserver?: IntersectionObserver }) {
      el._revealObserver?.disconnect()
    },
  })
})
