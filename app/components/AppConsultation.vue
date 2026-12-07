<script setup>
const content = useSiteContent()
const locale = inject('locale', ref('en'))
const route = useRoute()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  interest: '',
  message: '',
  consent: false,
  company: '',
})

const status = ref('idle')
const errorMessage = ref('')

const resetForm = () => {
  form.name = ''
  form.phone = ''
  form.email = ''
  form.interest = ''
  form.message = ''
  form.consent = false
  form.company = ''
  status.value = 'idle'
  errorMessage.value = ''
}

const applyQuery = () => {
  const queryInterest = route.query.interest
  if (typeof queryInterest === 'string' && content.value.enquiry.options.some((option) => option.value === queryInterest)) {
    form.interest = queryInterest
  }
}

onMounted(applyQuery)
watch(() => route.query.interest, applyQuery)

const handleSubmit = async () => {
  errorMessage.value = ''

  if (form.company) {
    status.value = 'success'
    return
  }

  if (!form.consent) {
    errorMessage.value =
      locale.value === 'bm'
        ? 'Sila bersetuju untuk dihubungi sebelum menghantar pertanyaan.'
        : 'Please agree to be contacted before sending your enquiry.'
    return
  }

  status.value = 'sending'

  try {
    await $fetch('/api/consultation', {
      method: 'POST',
      body: {
        name: form.name,
        whatsapp: form.phone,
        email: form.email,
        industry: form.interest,
        experience: form.message,
        consent: form.consent,
        company: form.company,
        locale: locale.value,
        source: 'website',
      },
    })
    status.value = 'success'
  } catch (error) {
    status.value = 'error'
    errorMessage.value = content.value.enquiry.error
  }
}
</script>

<template>
  <section id="enquiry" class="section enquiry">
    <div class="site-container enquiry-grid">
      <div v-reveal>
        <p class="eyebrow">{{ content.enquiry.eyebrow }}</p>
        <h2 class="section-title">{{ content.enquiry.title }}</h2>
        <p class="lede mt-6">{{ content.enquiry.lede }}</p>

        <div class="enquiry-channels">
          <div class="enquiry-channel">
            <span class="enquiry-channel__label">{{ content.contactPage.whatsappLabel }}</span>
            <a class="enquiry-channel__value" href="https://wa.me/60125074241" target="_blank" rel="noopener">
              012-507 4241
            </a>
          </div>
          <div class="enquiry-channel">
            <span class="enquiry-channel__label">{{ content.contactPage.phoneLabel }}</span>
            <a class="enquiry-channel__value" href="tel:+6075627290">07-562 7290</a>
          </div>
          <div class="enquiry-channel">
            <span class="enquiry-channel__label">{{ content.contactPage.emailLabel }}</span>
            <a class="enquiry-channel__value" href="mailto:operation@merit.edu.my">operation@merit.edu.my</a>
          </div>
          <div class="enquiry-channel">
            <span class="enquiry-channel__label">{{ content.contactPage.addressLabel }}</span>
            <span class="enquiry-channel__value text-sm">{{ content.contactPage.address }}</span>
          </div>
        </div>
      </div>

      <div v-reveal="{ delay: 100 }" class="enquiry-form">
        <div v-if="status === 'success'" class="form-success" aria-live="polite">
          <h3>{{ content.enquiry.successTitle }}</h3>
          <p>{{ content.enquiry.successText }}</p>
          <div class="flex flex-wrap gap-3">
            <a href="https://wa.me/60125074241" target="_blank" rel="noopener" class="btn btn--orange">
              {{ content.enquiry.whatsapp }}
            </a>
            <button type="button" class="btn btn--ghost" @click="resetForm">
              {{ content.enquiry.again }}
            </button>
          </div>
        </div>

        <form v-else @submit.prevent="handleSubmit">
          <div class="form-row">
            <div class="field">
              <label for="enquiry-name">{{ content.enquiry.name }}</label>
              <input
                id="enquiry-name"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                required
              />
            </div>
            <div class="field">
              <label for="enquiry-phone">{{ content.enquiry.phone }}</label>
              <input
                id="enquiry-phone"
                v-model="form.phone"
                type="tel"
                name="phone"
                autocomplete="tel"
                inputmode="tel"
                required
              />
            </div>
          </div>

          <div class="field">
            <label for="enquiry-email">{{ content.enquiry.email }}</label>
            <input
              id="enquiry-email"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
            />
          </div>

          <div class="field">
            <label for="enquiry-interest">{{ content.enquiry.interest }}</label>
            <select id="enquiry-interest" v-model="form.interest" name="interest" required>
              <option value="" disabled>{{ content.enquiry.interest }}</option>
              <option v-for="option in content.enquiry.options" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
          </div>

          <div class="field">
            <label for="enquiry-message">{{ content.enquiry.message }}</label>
            <textarea id="enquiry-message" v-model="form.message" name="message" rows="4"></textarea>
          </div>

          <div class="honeypot" aria-hidden="true">
            <label for="enquiry-company">Company</label>
            <input id="enquiry-company" v-model="form.company" type="text" name="company" tabindex="-1" autocomplete="off" />
          </div>

          <label class="checkbox">
            <input v-model="form.consent" type="checkbox" name="consent" required />
            <span>{{ content.enquiry.consent }}</span>
          </label>

          <p v-if="errorMessage" class="form-status" role="alert">{{ errorMessage }}</p>

          <button
            type="submit"
            class="btn btn--orange w-full mt-4"
            :disabled="status === 'sending'"
          >
            {{ status === 'sending' ? content.enquiry.sending : content.enquiry.submit }}
            <svg v-if="status !== 'sending'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 12h14m-5-5 5 5-5 5" />
            </svg>
          </button>

          <p class="form-privacy">{{ content.enquiry.privacy }}</p>
        </form>
      </div>
    </div>
  </section>
</template>
