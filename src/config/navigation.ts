export const sectionLinks = {
  benefits: { label: 'Beneficios', href: '#beneficios' },
  currencies: { label: 'Multidivisa', href: '#multidivisa' },
  family: { label: 'Para familias', href: '#familias' },
  parental: { label: 'Control parental', href: '#control-parental' },
  learn: { label: 'Aprender', href: '#aprender' },
  steps: { label: 'Cómo funciona', href: '#como-funciona' },
} as const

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
