import type { Ref } from 'vue'
import { siteContent, type Locale, type Localized } from '~/data/site-content'

export function useSiteContent() {
  const locale = inject<Ref<Locale>>('locale', ref('en'))
  return computed(() => siteContent[locale.value] ?? siteContent.en)
}

export function useLocalized() {
  const locale = inject<Ref<Locale>>('locale', ref('en'))
  return (value: Localized) => value[locale.value] ?? value.en
}
