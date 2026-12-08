<script setup>
const content = useSiteContent()
</script>

<template>
  <footer class="site-footer">
    <div class="site-container">
      <div class="footer-grid">
        <div>
          <NuxtLink to="/" class="footer-brand">
            <img
              src="/images/brand/merit-logo-full.svg"
              alt="Merit Skills Academy"
              class="footer-logo"
              width="1863"
              height="1683"
            />
            <span class="footer-logo-note">Pusat Bertauliah · L02145</span>
          </NuxtLink>
          <p class="footer-blurb">{{ content.footer.blurb }}</p>
        </div>

        <div>
          <h2 class="footer-heading">{{ content.footer.programmes }}</h2>
          <ul class="footer-links">
            <li><NuxtLink to="/programmes">{{ content.nav.programmes }}</NuxtLink></li>
            <li><NuxtLink to="/programmes?pathway=full-time">{{ content.footer.fbFullTime }}</NuxtLink></li>
            <li><NuxtLink to="/programmes/rpel-ppt">{{ content.nav.ppa }}</NuxtLink></li>
            <li><NuxtLink to="/employers">{{ content.nav.employers }}</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">{{ content.footer.centre }}</h2>
          <ul class="footer-links">
            <li><NuxtLink to="/about">{{ content.nav.about }}</NuxtLink></li>
            <li><NuxtLink to="/accreditation">{{ content.nav.accreditation }}</NuxtLink></li>
            <li><NuxtLink to="/facilities">{{ content.nav.facilities }}</NuxtLink></li>
            <li><NuxtLink to="/events">{{ content.nav.events }}</NuxtLink></li>
            <li><NuxtLink to="/contact">{{ content.nav.contact }}</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">{{ content.footer.contact }}</h2>
          <div class="footer-contact">
            <span>{{ content.contactPage.address }}</span>
            <a href="tel:+6075627290">07-562 7290</a>
            <a href="https://wa.me/60125074241" target="_blank" rel="noopener">012-507 4241 · WhatsApp</a>
            <a href="mailto:operation@merit.edu.my">operation@merit.edu.my</a>
            <a href="https://www.facebook.com/meritskills" target="_blank" rel="noopener">Facebook · meritskills</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-bottom__meta">
          <span>{{ content.footer.copyright }}</span>
          <NuxtLink to="/privacy">{{ content.footer.privacy }}</NuxtLink>
        </div>
        <AppBrandCredit tone="light" class="footer-credit" />
      </div>
    </div>
  </footer>
</template>

