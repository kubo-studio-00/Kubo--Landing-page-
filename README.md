# Kubo · Landing pública

Aplicación independiente para la landing de Kubo, billetera educativa y simulada. KUBO-LP-004 completa el recorrido con una conversación educativa ilustrativa, los pasos para empezar, un CTA final y el pie institucional.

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

Para revisar la muestra interna del sistema de diseño, abrí `/?fundamentos` con el servidor de desarrollo. El build de producción muestra el hero también con ese parámetro.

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

Los colores y las fuentes provienen de la identidad del frontend de Kubo. La landing usa Manrope y DM Sans mediante Google Fonts, con fallback sans-serif.

`src/styles/marketing.css` amplía los fundamentos con papel cálido y tinta profunda para el hero, violeta y lavanda para el área visual, y un ancho editorial máximo de 88 rem. El área visual usa geometría CSS provisional, pendiente de recibir el recurso conceptual original. Las evidencias de auditoría se guardan localmente bajo `evidence/`, fuera del build.

`src/config/exchangeRates.ts` fija las tasas ficticias en una referencia común en ARS y `src/domain/currency.ts` contiene la conversión pura. La entrada acepta coma o punto decimal, hasta dos decimales y un máximo de 1.000.000. El intercambio conserva el importe y cambia las monedas de origen y destino. Las visualizaciones de familia y control parental usan ejemplos de `src/config/productDemo.ts`. Las superficies de producto y sus estilos viven en `src/styles/product.css`.

La demostración educativa usa preguntas y respuestas predefinidas en `src/config/educationalTopics.ts`. El menú y el pie comparten las anclas declaradas en `src/config/navigation.ts`.

## Vercel

`vercel.json` declara Vite, instalación reproducible con `npm ci` y salida en `dist/`. Al configurar un proyecto en Vercel, seleccioná Node.js 24 y cargá las variables públicas de acceso cuando se confirmen los destinos de cada entorno. Se conserva `noindex` durante la revisión previa al lanzamiento.
