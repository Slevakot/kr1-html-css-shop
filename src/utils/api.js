export async function apiRequest(url, options = {}) {
  const method = options.method ?? 'GET'
  const startedAt = performance.now()

  try {
    const response = await fetch(url, options)
    const data = await response.json()
    const details = {
      method,
      url,
      status: response.status,
      durationMs: Math.round(performance.now() - startedAt),
      request: options.body ? JSON.parse(options.body) : undefined,
      response: data,
    }

    if (import.meta.env.DEV) {
      console.info(`[API] ${method} ${url} → ${response.status}`, details)
    }

    return { response, data }
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error(`[API] ${method} ${url} failed`, {
        method,
        url,
        durationMs: Math.round(performance.now() - startedAt),
        error: error.message,
      })
    }
    throw error
  }
}
