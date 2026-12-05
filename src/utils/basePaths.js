export const BASE_URL = import.meta.env.BASE_URL || '/'

export function withBase(path = '') {
  if (!path || /^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('#')) {
    return path
  }

  const normalizedPath = path.startsWith('/') ? path.slice(1) : path
  if (!normalizedPath) return BASE_URL

  return BASE_URL === '/' ? `/${normalizedPath}` : `${BASE_URL}${normalizedPath}`
}

export function getAppPath(pathname = window.location.pathname) {
  let appPath = pathname

  if (BASE_URL !== '/') {
    const basePath = BASE_URL.replace(/\/$/, '')
    if (appPath === basePath) {
      appPath = '/'
    } else if (appPath.startsWith(`${basePath}/`)) {
      appPath = appPath.slice(basePath.length)
    }
  }

  return appPath.replace(/\/$/, '') || '/'
}
