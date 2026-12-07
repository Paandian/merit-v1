export function useAsset() {
  const baseURL = useRuntimeConfig().app.baseURL || '/'
  const prefix = baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL

  return (path: string) => {
    if (!path) return path
    if (/^https?:\/\//.test(path) || path.startsWith('data:')) return path
    return `${prefix}${path.startsWith('/') ? path : `/${path}`}`
  }
}
