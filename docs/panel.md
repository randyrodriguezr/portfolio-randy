# Panel de contenido

El panel está en <https://helpful-daffodil-80c2a8.netlify.app/keystatic> y permite gestionar la foto de la portada, educación, experiencia, publicaciones, certificaciones, proyectos, tecnologías y «Mi camino». Los textos se guardan en `content/` y las imágenes en `public/images/`.

Dos sitios de Netlify publican este repositorio y ambos se actualizan con cada cambio en `main`:

- `helpful-daffodil-80c2a8` tiene las claves del panel. No lo borres.
- `portafolio-randy-rodriguez` es la dirección pública del portafolio. Ahí `/keystatic` avisa que faltan las claves.

## Usarlo en tu computadora

1. Ejecuta `npm install` y luego `npm run dev`.
2. Abre <http://127.0.0.1:3000/keystatic>. No pide claves: guarda directamente en tus archivos.
3. Sube los cambios con git.

## Volver a activarlo (solo si cambias de sitio o pierdes las claves)

El sitio de Netlify debe estar conectado a este repositorio, para que se publique con cada cambio en `main`.

1. Crea un archivo `.env.local` con esta línea:

   ```
   NEXT_PUBLIC_KEYSTATIC_STORAGE=github
   ```

2. Ejecuta `npm run dev` y abre <http://127.0.0.1:3000/keystatic/setup>.
3. En **Deployed App URL** escribe `https://helpful-daffodil-80c2a8.netlify.app` y crea la GitHub App. Al terminar, instálala solo en el repositorio `portfolio-randy`.
4. El asistente guarda cuatro claves en un archivo `.env`. No lo subas a GitHub ni lo compartas; git ya lo ignora.
5. En Netlify, abre `helpful-daffodil-80c2a8`, entra en **Project configuration > Environment variables**, elige **Add a variable > Import from a .env file**, pega el contenido de `.env` sin los comentarios (todo lo que sigue a `#`) y pulsa **Import variables**. Deben quedar estas cuatro:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`
6. Vuelve a publicar el sitio y entra en <https://helpful-daffodil-80c2a8.netlify.app/keystatic>.
7. Borra `.env.local` si quieres que el panel de tu computadora vuelva a guardar en tus archivos.

Solo pueden guardar cambios las cuentas de GitHub con permiso de escritura en el repositorio. Cada cambio se ve en el sitio cuando Netlify termina de publicarlo.
