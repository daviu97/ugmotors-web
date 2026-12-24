# UG Motors (ugmotors.cl)

Sitio de una sola página: `public/index.html`. Se publica solo: cada `git push` a `main` lo despliega Cloudflare Workers Builds en 1 a 2 minutos.

Los estilos de Tailwind se generan de antemano en `public/css/tailwind.css` (ya no se usa el CDN). Si agregas o cambias clases de Tailwind en `public/index.html`, corre `npm install` una vez y luego `npm run css`, y sube también ese archivo. Si no, las clases nuevas no tendrán estilo.

## Publicar un auto
- Fotos en `public/autos/<marca-modelo-año>/`: `01.jpg`, `02.jpg`… a 1600x1200 y miniaturas `t01.jpg`… a 360x270. La `01` es la portada.
- En las fotos, la patente se tapa con el logo de UG Motors (placa blanca con la llanta y el logotipo).
- Agregar el auto al principio de `const CARS = [...]` en `public/index.html`, con `fotos: FOTOS('<carpeta>', <cantidad>)`. `precio: null` muestra "Precio a consultar".
- La portada muestra a pantalla completa el primer auto disponible de `CARS`. Con `fotoPortada: <número>` eliges qué foto usar: conviene una con el auto hacia la derecha, para que el título no lo tape.

## Marcar un auto como vendido
Agregar `vendido: true` a su entrada en `CARS`. Queda en gris con el timbre "Vendido", va al final del catálogo, deja de aparecer en la portada y su botón de WhatsApp pide uno parecido.

## Diseño
Antes de cambiar el diseño, usar las skills en `.claude/skills/`: frontend-design, ui-ux-pro-max, las de Emil Kowalski (emil-design-eng, animate, review-animations, mobile-native, fix-layout-shift y otras) y taste-copywriting para los textos.
La skill principal de Taste Skill (design-taste-frontend) pesa unos 120 MB y no está en el repositorio. Para usarla, clonar https://github.com/Leonxlnx/taste-skill y copiar `skills/taste-skill` a `~/.claude/skills/design-taste-frontend`. Mantener la paleta del logo (negro asfalto `#1B1E25`, gris maza `#8B95A7`), la tipografía Archivo y la llanta del logo que gira con el scroll.

## Contacto en el sitio
WhatsApp: David +56 9 8250 2791 y José +56 9 6907 7119 (`CONFIG.ASESORES`). Correo: ugmotorscl@gmail.com. Instagram: @ugmotors.cl.
