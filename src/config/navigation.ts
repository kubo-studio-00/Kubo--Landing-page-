function parsePublicUrl(value?: string): string | null {
  const candidate = value?.trim()
  if (!candidate || !/^https:\/\/[^/\\?#\s]+/i.test(candidate) || /[\\\s]/.test(candidate)) {
    return null
  }

  try {
    const url = new URL(candidate)
    if (url.username || url.password) return null
    return url.href
  } catch {
    return null
  }
}

export interface AuthLinks {
  login: string | null
  register: string | null
}

export function resolveAuthLinks(env: { VITE_LOGIN_URL?: string; VITE_REGISTER_URL?: string }): AuthLinks {
  return {
    login: parsePublicUrl(env.VITE_LOGIN_URL),
    register: parsePublicUrl(env.VITE_REGISTER_URL),
  }
}
