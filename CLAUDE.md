# GoWebs — web del estudio (gowebs.site)

Instrucciones del proyecto para Claude Code. Léelas siempre antes de trabajar.

## Quién soy y qué es GoWebs
- GoWebs es mi estudio: creo **sitios web y aplicaciones a medida** para negocios en Marruecos (Alhucemas / Rif).
- Antes se llamaba "Rafik Web Design" (rafik.site). Ese nombre NO debe aparecer en la web nueva.
- Trabajo solo (quizá en el futuro seamos 3). **No inventes equipo, jefes de proyecto, portales de seguimiento, socios financieros ni cifras de proyectos** que no pueda demostrar. Tono: cercano, profesional, directo ("travail direct avec votre développeur").
- No sé programar: explícame lo que haces en lenguaje sencillo y en **español**. El texto de la web va en **francés**.

## Datos
- Dominio: **gowebs.site** (alojado en Vercel, desplegado desde GitHub: cada push a `main` publica la web).
- WhatsApp: +212 639 083 315 → enlace `https://wa.me/212639083315`
- Email: provisionalmente contact@gowebs.site (confírmame antes de publicar).
- Idioma: **solo francés** por ahora. Deja el texto organizado (un archivo de textos o constantes) para poder añadir árabe e inglés más adelante.

## Tecnología
- **Vite + React + TypeScript + Tailwind CSS**, animaciones con **Framer Motion** (y canvas/WebGL o Three.js solo si hace falta para el fondo de la portada).
- Rutas con React Router. Añade `vercel.json` con rewrite de todas las rutas a `/index.html` para que funcionen al recargar.
- Responsive (móvil primero), rápido, accesible. Respeta `prefers-reduced-motion`.
- Antes de decirme que algo está terminado: `npm run build` sin errores y revisa la web en local.

## Estructura y menú
Menú fijo arriba: **Accueil · Webmaster · Applications · Contact** (logo "GoWebs" a la izquierda, botón WhatsApp a la derecha). Footer con contacto y enlaces.

### 1. Accueil (portada)
- Presentación **espectacular**: fondo épico animado a pantalla completa (por ejemplo partículas / malla 3D / gradientes en movimiento / efecto espacio), título que aparece con animación, subtítulo y dos botones: "Créer mon site web" → Webmaster y "Créer mon application" → Applications.
- Idea de texto: « GoWebs — Sites web & applications sur mesure pour votre entreprise ».
- Debajo, bloques cortos: qué hago (Web / Apps), por qué yo (trato directo, precios transparentes, soporte), proceso en 3 pasos, llamada final a WhatsApp.
- Nada genérico ni con aspecto de plantilla: tiene que impresionar.

### 2. Webmaster (creación de sitios web)
- Explicación de los servicios web: site vitrine, e-commerce, portfolio, blog, réservation, espace membre, multilingue, SEO.
- **3 "ventanas" de ejemplo**: mockups con marco de navegador (barra con 3 puntitos y URL) que muestran 3 webs **inventadas** pero creíbles, por ejemplo: un restaurante, una tienda online y un hotel / riad. Con animación al hacer scroll o hover. Deja claro que son ejemplos de diseño ("Exemples de réalisations possibles"), no clientes reales.
- **Calculadora de presupuesto** (precios en MAD, ver tabla abajo) con botón "Discuter de ce devis" que abre WhatsApp con el mensaje y el importe.
- Proceso de trabajo, pagos (30/40/30), qué incluye, FAQ.

### 3. Applications (creación de aplicaciones)
- Apps a medida: **gestion de restaurant** (commandes, menu, caisse), **gestion de pharmacie** (stock, ventes, fournisseurs), **gestion administrative / entreprise**, **gestion de salle de sport** (R-GYM: Python + CustomTkinter, biométrie ZKTeco, licence à vie), apps web y móviles.
- **3 "ventanas" de ejemplo**: mockups de interfaces de apps **inventadas** (dashboard de restaurante, gestión de farmacia, gestión de gimnasio), con marco de ventana de escritorio o móvil y animación.
- Precios: **« Sur devis »** con botón a WhatsApp. (Si más adelante doy precios orientativos, se añaden aquí.)
- Bloque destacado de **R-GYM** (texto abajo).

### 4. Contact
- WhatsApp (principal), email, formulario sencillo (nombre, teléfono, tipo de proyecto, mensaje) que abre WhatsApp o mailto con los datos (sin backend por ahora).

## Precios de webs (calculadora)
Base: **3.000 MAD** = Site Vitrine · 1-5 pages · Template adapté · SEO basique.

| Opción | Suplemento sobre la base |
|---|---|
| Type: Site Vitrine | 0 (3.000) |
| Type: E-commerce | +5.000 (8.000) |
| Type: Portfolio | −500 (2.500) |
| Type: Blog | −1.000 (2.000) |
| Pages 6-10 | +1.500 |
| Pages 11-20 | +3.500 |
| Pages 20+ | +6.000 |
| Design Sur Mesure (unique, de zéro) | +3.000 |
| Design Premium (animations & interactions avancées) | +6.000 |
| SEO Avancé (recherche, vitesse, schema markup) | +2.500 |
| Site Multilingue | +2.000 |
| Réservation / prise de RDV | +1.500 |
| Espace membre / connexion | +3.000 |

Los suplementos se suman. Texto bajo el precio:
- « Estimation pour la création. Le prix final peut varier. »
- Frais annuels non inclus : hébergement à partir de 400 MAD/an, nom de domaine à partir de 150 MAD/an.
- Autonomie totale : le client reçoit tous les accès pour renouveler lui-même hébergement et domaine.
- Option « Tranquillité » : je gère renouvellements et maintenance technique, frais unique de 500 MAD au début du projet.

## Contenido de referencia
El archivo **"Contenido web actual.md"** tiene todo el texto de la web vieja (FAQ, glosario, proceso, R-GYM…). Úsalo como base, reescrito y más corto, aplicando estas decisiones:
- **Hosting NO incluido** en el precio (como en la calculadora). Corrige la FAQ que decía lo contrario.
- **Quitar**: la sección comparativa "Qui devrait créer votre site web ?" (precios 30.000-150.000 MAD), "Plus de 50 projets", "équipe complète", "chef de projet dédié", "portail de suivi en temps réel", "partenaires financiers", la opción « urgent » y el PDF del devis (no existen).
- **Mantener**: pagos 30/40/30, 30 jours de support post-lancement gratuit, modifications raisonnables incluses, maintenance mensuelle à partir de 990 MAD/mois, 5% de remise si paiement total d'avance, démarrage sous 48h après confirmation, délais (vitrine 2-3 semaines, e-commerce 6-8 semaines).
- Tecnologías: WordPress, WooCommerce, React, Node.js, Laravel, Python.
- Corregir cualquier palabra en español dentro del francés.

## Estilo visual
- Moderno, oscuro y "premium" en la portada (fondo épico), secciones claras y legibles.
- Paleta propuesta (pregúntame antes de fijarla): fondo casi negro / azul noche, acento eléctrico (azul-violeta o naranja), texto blanco.
- Tipografía con carácter para títulos (p. ej. Space Grotesk, Sora o Clash Display) y una legible para el texto (Inter).
- Microanimaciones al hacer scroll, hover en tarjetas, transiciones suaves entre páginas.
- Antes de programar el diseño, enséñame 2-3 propuestas de estilo y espera a que elija.
