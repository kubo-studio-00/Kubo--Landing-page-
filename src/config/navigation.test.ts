import { expect, it } from 'vitest'
import { resolveAuthLinks } from './navigation'

it.each([undefined, ' ', '#', '/relative', '//example.com', 'http://example.com', 'https://%', 'https://user@example.com'])(
  'descarta una URL sin destino HTTPS público válido (%s)',
  (value) => {
    expect(resolveAuthLinks({ VITE_LOGIN_URL: value, VITE_REGISTER_URL: value })).toEqual({
      login: null,
      register: null,
    })
  },
)

it('recorta espacios alrededor de una URL HTTPS', () => {
  expect(resolveAuthLinks({ VITE_REGISTER_URL: ' https://example.com/ ' }).register).toBe('https://example.com/')
})
