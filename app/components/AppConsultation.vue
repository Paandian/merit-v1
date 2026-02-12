<script setup>
const t = inject('t')
const locale = inject('locale')

const form = ref({
  name: '',
  whatsapp: '',
  industry: '',
  experience: ''
})

const isSubmitting = ref(false)
const submitted = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  
  try {
    const { data, error } = await $fetch('/api/consultation', {
      method: 'POST',
      body: form.value
    })

    if (error) throw new Error(error)
    
    submitted.value = true
    
    // Reset form after 5 seconds
    setTimeout(() => {
      submitted.value = false
      form.value = {
        name: '',
        whatsapp: '',
        industry: '',
        experience: ''
      }
    }, 5000)
  } catch (err) {
    console.error('Submission error:', err)
    alert(t('errorText'))
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="consultation" class="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4">
      <div class="bg-merit-blue rounded-[2.5rem] p-12 lg:p-24 relative overflow-hidden shadow-3xl shadow-blue-900/40">
        <div class="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 L100 0 L100 100 Z" fill="white" />
          </svg>
        </div>

        <div class="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="font-heading text-4xl lg:text-5xl font-bold text-white mb-6">
              {{ t('consultationTitle') }}
            </h2>
            <p class="text-blue-200 text-lg mb-8 leading-relaxed">
              {{ t('consultationText') }}
            </p>
            <div class="flex items-center gap-6">
              <div class="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-merit-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </div>
              <div>
                <div class="text-blue-200 text-sm font-bold uppercase tracking-widest">{{ t('skudaiOffice') }}</div>
                <div class="text-white text-2xl font-bold">07-562 7290</div>
              </div>
            </div>
          </div>

          <div class="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-2xl transition-colors">
            <div v-if="submitted" class="h-full flex flex-col items-center justify-center py-12 text-center">
              <div class="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 class="text-2xl font-bold text-merit-blue dark:text-white mb-2">
                {{ t('successTitle') }}
              </h3>
              <p class="text-gray-500 dark:text-gray-400">
                {{ t('successText') }}
              </p>
            </div>
            
            <form v-else class="space-y-4" @submit.prevent="handleSubmit">
              <div class="grid sm:grid-cols-2 gap-4">
                <input 
                  v-model="form.name"
                  type="text" 
                  :placeholder="t('fullName')" 
                  required
                  class="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-merit-orange outline-none dark:text-white transition-colors"
                >
                <input 
                  v-model="form.whatsapp"
                  type="tel" 
                  :placeholder="t('whatsapp')" 
                  required
                  class="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-merit-orange outline-none dark:text-white transition-colors"
                >
              </div>
              <select 
                v-model="form.industry"
                required
                class="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-merit-orange outline-none text-gray-700 dark:text-gray-300 transition-colors"
              >
                <option value="" disabled>{{ t('industry') }}</option>
                <option value="Automotive">Automotive</option>
                <option value="Electrical">Electrical</option>
                <option value="Administration">Administration</option>
                <option value="Construction">Construction</option>
                <option value="Other">Other / Others</option>
              </select>
              <textarea 
                v-model="form.experience"
                :placeholder="t('experience')" 
                class="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-merit-orange outline-none h-32 dark:text-white transition-colors"
              ></textarea>
              <button 
                type="submit"
                :disabled="isSubmitting"
                class="w-full py-4 bg-merit-orange text-white font-bold rounded-lg shadow-lg hover:bg-orange-600 dark:hover:bg-orange-500 hover:shadow-orange-500/20 transition-all uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-70"
              >
                <svg v-if="isSubmitting" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ t('submit') }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
