/**
 * Absolute URL helpers that follow the deployment: build mount point
 * (`app.baseURL`, e.g. `/v1/` or `/`) and public origin (`siteUrl`).
 */
export function useSiteMeta() {
  const config = useRuntimeConfig()
  const baseURL = String(config.app.baseURL || '/').replace(/\/?$/, '/')
  const siteUrl = String(config.public.siteUrl || 'https://merit.edu.my').replace(/\/+$/, '')

  const absolute = (path = '') => `${siteUrl}${baseURL}${String(path).replace(/^\/+/, '')}`

  return { baseURL, siteUrl, absolute }
}
