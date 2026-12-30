# Kubo · Landing pública

Aplicación independiente para la landing de Kubo, billetera educativa y simulada. KUBO-LP-001 expone una pantalla técnica provisional para revisar los fundamentos.

## Desarrollo

Requisitos de entorno: Node.js 24 y npm.

```sh
npm ci
npm run dev
```

Vite muestra la dirección local en la terminal. Los comandos de verificación son:

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

`npm run test:watch` ejecuta las pruebas en modo interactivo. `npm run preview` sirve localmente la compilación de `dist/`.

## Enlaces de acceso

Copiá `.env.example` a `.env.local` si necesitás configurar enlaces. `VITE_LOGIN_URL` y `VITE_REGISTER_URL` se resuelven por separado y requieren URLs HTTPS absolutas sin credenciales. Si falta una URL o su formato es inválido, la interfaz muestra un aviso en texto. Las variables `VITE_*` son públicas y se incorporan durante el build.

## Estructura

- `src/app/` compone la pantalla y la navegación.
- `src/sections/` aloja secciones independientes, incluida la muestra técnica.
- `src/components/` contiene las piezas reutilizables del sistema de diseño.
- `src/config/` centraliza la validación de destinos de acceso.
- `src/styles/` define los tokens de Tailwind 4 y los estilos globales.
- `src/test/` contiene la configuración de pruebas. Las pruebas viven junto al código.
- `public/kubo.svg` se comparte entre el BrandMark y el favicon.

Los colores y las fuentes provienen de la identidad del frontend de Kubo. La muestra usa Manrope y DM Sans mediante Google Fonts, con fallback sans-serif.

## Vercel

`vercel.json` declara Vite, instalación reproducible con `npm ci` y salida en `dist/`. Al configurar un proyecto en Vercel, seleccioná Node.js 24 y cargá las variables públicas de acceso cuando se confirmen los destinos de cada entorno. La pantalla provisional incluye `noindex`.
