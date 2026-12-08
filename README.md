# Restaurante Los Alcaldes — Web (Next.js 15, exportación estática)

## Probar en local
0. **Sin instalar nada:** abre `vista-previa-local.html` con doble clic (maqueta autónoma; la web real es la de Next.js).
1. Instala Node.js 20.9 o superior.
2. `npm install`
3. Desarrollo con recarga: `npm run dev` → http://localhost:3000
4. Versión final (HTML estático): `npm run build` y luego `npm run preview` → http://localhost:3000
   (`build` genera la carpeta `out/` con `index.html`; `preview` la sirve con las cabeceras de seguridad.)

## Qué completar (todo marcado como «pendiente»)
- `src/data/site.ts`: horarios, redes (por .env.local), WhatsApp si existe.
- `src/data/carta.ts`: platos y precios reales. `src/data/galeria.ts` + `public/images/`: fotos reales.
- `src/app/aviso-legal/page.tsx`: titular, CIF, correo, plazos. Revísalo con un profesional jurídico.
- `.env.local` (copia de `.env.example`): URL final, endpoint HTTPS del formulario (Formspree, etc.).

## Hostear más adelante
Sube `out/` a Netlify / Cloudflare Pages (usa `public/_headers`) o a un VPS (usa `deploy/nginx.conf`, con HTTPS). Con Vercel, añade las mismas cabeceras en un `vercel.json`. Antes de publicar: `npm run audit:prod`, y comprueba las cabeceras en securityheaders.com.

## Seguridad
CSP estricta (sin dominios de terceros salvo el mapa de Google, cargado solo con clic), HSTS, nosniff, Referrer-Policy, Permissions-Policy, anti-clickjacking. `script-src` lleva `'unsafe-inline'` porque Next.js exporta scripts en línea y no admite nonce en sitios estáticos. Formulario con validación, honeypot, límites de longitud, timeout, solo HTTPS y sin cookies. Sin `dangerouslySetInnerHTML` salvo el JSON-LD escapado.

## Reservas: cómo hacer que lleguen por correo
La web es estática (sin servidor), así que el envío lo hace un servicio externo gratuito:
1. Crea cuenta en formspree.io con el correo del restaurante y pulsa «New form». Confirma el correo.
2. Copia la URL del formulario (empieza por `https://formspree.io/f/…`).
3. En Cloudflare Pages → Settings → Environment variables añade `NEXT_PUBLIC_RESERVAS_ENDPOINT` con esa URL y vuelve a desplegar (las variables `NEXT_PUBLIC_` se incorporan al compilar). En local, ponla en `.env.local`.
4. Prueba una reserva. El plan gratuito de Formspree admite unos 50 envíos al mes; si no basta, usa un plan de pago o una función propia con Resend.
Alternativa sin cuenta: `NEXT_PUBLIC_RESERVAS_EMAIL=correo@restaurante.es`; el botón abre el correo del cliente con la reserva escrita (el cliente debe pulsar enviar).
Si el gráfico de galería está vacío, la sección y su enlace se ocultan solos hasta que añadas fotos.

## Vídeo de demostración (escritorio y móvil)
1. `npm run build` y, en otra terminal, `npm run preview`.
2. `npm install` (instala Playwright) y `npx playwright install chromium`.
3. `npm run demo:video`. Genera `videos/escritorio.webm` y `videos/movil.webm`.
Para MP4 (más compatible): `ffmpeg -i videos/escritorio.webm videos/escritorio.mp4`.

## Animaciones 3D
Solo CSS y un poco de JavaScript, sin librerías de terceros: suelo de damero en perspectiva que avanza en la portada, inclinación 3D de las fotos con el ratón, sello con profundidad y aparición en perspectiva al hacer scroll. Todo se desactiva con «reducir movimiento» del sistema, y la inclinación solo funciona con ratón.
