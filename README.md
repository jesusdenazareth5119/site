# Iglesia Jesús de Nazareth – Sitio web estático

Sitio ligero en HTML/CSS/JS con español por defecto y alternancia a inglés. Incluye héroe, eventos, galería, información y mapa.

## Archivos
- `index.html`
- `styles.css`
- `script.js`
- `assets/logo.svg`

## Uso local
- Abra `index.html` directamente en el navegador.
- O con un servidor simple:

```bash
# macOS / Linux
python3 -m http.server 5500
# luego visite: http://localhost:5500/
```

## Idiomas
- Botón ES/EN en la barra superior cambia el idioma en toda la página.
- Textos traducibles están definidos en `script.js` en el objeto `translations`.

## Eventos
Edite el arreglo `events` en `script.js`:
```js
const events = [
  {
    title: { es: 'Servicio de Domingo', en: 'Sunday Service' },
    date: '2025-10-12', // YYYY-MM-DD o texto libre
    time: { es: '11:00 AM', en: '11:00 AM' },
    location: 'Auditorio Principal',
    description: { es: 'Únete a nosotros…', en: 'Join us…' }
  }
];
```
- Con formato `YYYY-MM-DD` la fecha se muestra con el locale del idioma.

## Galería
Edite `gallery` en `script.js`. Puede usar URLs absolutas o añadir imágenes a `assets/` y referenciarlas, por ejemplo `./assets/foto1.jpg`.

## Dirección y mapa
La dirección está en `index.html`. El mapa usa un iframe de Google Maps con la ubicación: `5119 S 25th St, Omaha, NE 68107`.

## Despliegue
Cualquier hosting estático sirve. Opciones:
- GitHub Pages: suba los archivos a la raíz del repo y habilite Pages.
- Netlify / Cloudflare Pages: arrastre y suelte la carpeta para desplegar.

## Conectar dominio desde Squarespace
Usted ya posee el dominio en Squarespace. Flujo típico con Netlify/Pages:
1) En el hosting configure el sitio y obtenga el dominio técnico (`*.netlify.app` o `*.pages.dev`).
2) En Squarespace → Domains → su dominio → DNS, añada:
   - `CNAME` para `www` apuntando al dominio técnico del hosting.
   - Registros raíz según la guía del hosting (A/ALIAS/ANAME si aplica).
3) En el hosting añada su dominio personalizado y complete la verificación/SSL.

## Personalización
- Colores: variables al inicio de `styles.css` (`--purple-*`).
- Tipografía: Google Fonts en el `<head>` de `index.html`.
- Logo: reemplace `assets/logo.svg` por el suyo.

---
¿Quiere horarios, doctrinas, formulario de contacto o transmisión en vivo? Dígame y los agregamos.
