# UG Motors · ugmotors.cl

Sitio estático publicado en Cloudflare Workers (basado en ugaldeautomotriz.cl, con la identidad de UG Motors).

- `public/index.html`: la página completa. El catálogo está en `const CARS = [...]`.
- `public/autos/<auto>/`: fotos de cada auto (`01.jpg`, `02.jpg`… y miniaturas `t01.jpg`…).
- La llanta del logo gira al hacer scroll (`.wheel-logo`).
