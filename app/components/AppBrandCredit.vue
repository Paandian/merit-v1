<script setup>
/**
 * Built by Merit Techlab.
 *
 * Approved Version 3 Contour/Ember credit. Presentation only: no link, no
 * hover state, no pointer cursor. The labels and wordmark follow the surface;
 * the ember contour keeps its approved colour.
 */
import brandCreditSvg from '~/assets/brand/brand-credit.svg?raw'

defineProps({
  tone: { type: String, default: 'light' }, // ink | light
})
</script>

<template>
  <span
    class="brand-credit"
    :class="`brand-credit--${tone}`"
    v-html="brandCreditSvg"
  />
</template>

<style scoped>
.brand-credit {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  flex: none;
  line-height: 0;
}

.brand-credit--ink {
  color: var(--muted, #6f6253);
  --brand-credit-wordmark: var(--ink, #271503);
}

.brand-credit--light {
  color: #fff;
  --brand-credit-wordmark: #fff;
}

.brand-credit :deep(svg) {
  display: block;
  width: auto;
  height: 18px;
  text-transform: none;
  letter-spacing: normal;
  word-spacing: normal;
}

@media (max-width: 640px) {
  .brand-credit :deep(svg) {
    height: 16px;
  }
}
</style>
