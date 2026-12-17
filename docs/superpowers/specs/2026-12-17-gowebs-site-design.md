# GoWebs — diseño de la web (gowebs.site)

Fecha: 17/12/2026 · Estado: aprobado por el usuario (17/12/2026)
Fuentes: `CLAUDE.md` (requisitos), `Contenido web actual.md` (textos de la web vieja), prototipo `.superpowers/brainstorm/135-1797517320/content/particules-v4.html` (sección A) y `foto-y-logo.html`.

## 1. Intención

GoWebs es el estudio de una sola persona (Rafik), que crea sitios web y aplicaciones a medida para negocios de Alhucemas / el Rif y del resto de Marruecos. La web tiene que:
- **Impresionar en la portada** (tecnología avanzada, animación interactiva), para que el visitante piense «este sabe hacer cosas que otros no hacen».
- **Convertir en conversaciones de WhatsApp**: todos los caminos acaban en un mensaje de WhatsApp prerrellenado.
- **Ser honesta**: un desarrollador, trato directo, precios claros. Nada de equipos, oficinas, cifras ni clientes inventados.

## 2. Objetivos, no-objetivos y anti-objetivos

**Objetivos**
- 4 páginas: Accueil, Webmaster, Applications y Contact, más una página 404. Menú fijo y footer.
- Portada con la galaxia de partículas interactiva (elegida por el usuario).
- Calculadora de presupuesto web en MAD que abre WhatsApp con el detalle y el importe.
- 3 mockups de webs y 3 de apps, inventados y presentados como ejemplos.
- Texto solo en francés, guardado en un archivo de textos para añadir después árabe e inglés.

**No-objetivos (por ahora)**
- Backend, base de datos, envío de formularios a un servidor, panel de administración, blog.
- Árabe e inglés (solo se prepara la estructura).
- Precios de las apps (todas « sur devis »).

**Anti-objetivos (aunque funcione, sería un fracaso si…)**
- **Se nota que está hecha con IA o con plantilla** (requisito explícito del usuario, ver §6).
- Aparece «Rafik Web Design», rafik.site, equipos, jefes de proyecto, portales de seguimiento, socios financieros, « Plus de 50 projets », la opción « urgent » o un PDF de presupuesto.
- La portada va lenta o se cuelga en un móvil Android normal.
- Se promete algo que no se ofrece: las integraciones ofrecidas son solo **WhatsApp, Google Maps, pagos online y reservas**; todo lo demás es « sur devis ».

## 3. Restricciones

- **Stack:** Vite + React + TypeScript + Tailwind CSS + Framer Motion + React Router; Three.js solo para la portada.
- **Despliegue:** repo `https://github.com/webrafikapp/miweb.git` (vacío; Vercel ya está conectado). Cada push a `main` publica. `vercel.json` con rewrite de todas las rutas a `/index.html`.
- Diseño mobile-first, accesible (contraste AA, foco visible, navegable con teclado) y respetando `prefers-reduced-motion`.
- Antes de dar algo por terminado: `npm run build` sin errores y revisión en local.
- El usuario no programa: explicaciones en español y sencillas. Textos de la web en francés.

## 4. Enfoques considerados (para la galaxia de la portada)

| Enfoque | Ventajas | Inconvenientes |
|---|---|---|
| **Three.js directo en un componente React** ✅ elegido | Mismo código que el prototipo aprobado; control total del rendimiento; se carga aparte del resto | Hay que gestionar a mano el ciclo de vida (montar, desmontar, redimensionar) |
| React Three Fiber | Más «React» y cómodo para escenas grandes | Más dependencias y peso para una sola escena |
| Vídeo pregrabado | Ligerísimo | Pierde la interacción con el ratón, que es lo que gustó |

Lo elegí yo, porque el usuario me dejó decidir cómo construirlo.

## 5. Identidad visual (decidida con el usuario)

**Colores (toda la web es oscura):**
| Token | Hex | Uso |
|---|---|---|
| `night` | `#04060F` | Fondo general |
| `surface` | `#0A1024` | Bloques y paneles |
| `line` | `rgba(160,180,255,.18)` | Bordes finos |
| `text` | `#E8ECFF` | Texto principal |
| `muted` | `#9FB0D9` | Texto secundario |
| `cyan` | `#22D3EE` | Acento (degradado) |
| `violet` | `#8B5CF6` | Acento (degradado) |
| `pink` | `#F0ABFC` | Brillo puntual (partículas y punto del logo) |
| `whatsapp` | `#25D366` | Todos los botones de WhatsApp |

**Tipografía:** títulos en **Michroma** (Google Fonts); texto e interfaz en **Inter**. Michroma solo en títulos y en el logo, nunca en párrafos.

**Logo:** una «G» abierta dibujada como una órbita (trazo con degradado cian→violeta) y un punto rosa que gira alrededor (rotación lenta, de unos 6 s por vuelta, que se detiene con reduced-motion). Al lado, « GOWEBS » en Michroma. Se hace en SVG y es la base del favicon. **No** se usa el logo dorado con serif que aparece en la foto.

**Foto:** `imagenes/rafik.webp`, recortada para que solo se vea a Rafik de cintura para arriba (sin la oficina ni el letrero «GoWebs» del fondo), en **color natural**, con los bordes fundidos en negro. Va en el bloque « Vous parlez directement avec votre développeur ». Conviene exportar el recorte como archivo propio (por ejemplo `rafik-crop.webp`, de unos 800 px), para no cargar la imagen entera.

## 6. Reglas «que no parezca hecha con IA» (requisito del usuario)

No hacer:
- Emojis o iconos genéricos repetidos en rejillas de 3 tarjetas iguales (icono + título + frase).
- Frases vacías (« Transformez votre vision », « solutions innovantes », « boostez »).
- Degradados en todas partes. El cian-violeta va solo en: portada, botón principal, importe de la calculadora y logo.
- Etiquetas pequeñas en MAYÚSCULAS encima de cada título, flechas «→» en todos los botones o numeración 01/02/03 salvo en secuencias reales (el proceso sí lo es).
- «Fade + slide up» en cada sección, o hover que levanta todas las tarjetas.
- Testimonios, cifras o logos de clientes.

Hacer:
- Primera persona y concreción: « je », MAD, plazos, Al Hoceima.
- Un formato propio para cada contenido: la calculadora como herramienta, el proceso como línea de tiempo, la FAQ como acordeón y los ejemplos como ventanas de navegador o de app.
- Iconos SVG dibujados a medida con un único estilo de trazo.
- Movimiento con sentido: un gran momento (la galaxia) y, aparte de eso, solo animaciones que respondan a lo que hace el usuario (abrir, elegir, calcular, hover en los mockups). Los mockups pueden animarse al entrar en pantalla, porque son «demos».

## 7. Portada: la galaxia de partículas

Se porta la sección A del prototipo `particules-v4.html`:
- Three.js con `ShaderMaterial` (partículas calculadas en la tarjeta gráfica) + `UnrealBloomPass`.
- Secuencia en bucle cada ~4,6 s: **galaxia espiral → navegador → móvil → panel de gestión → logo GoWebs**. Transición de ~1,9 s con remolino. Una etiqueta discreta abajo a la derecha nombra la forma (« Site web », « Application mobile », « Application de gestion »).
- Ratón: aparta las partículas y la escena se inclina ligeramente. En pantalla táctil, el dedo hace lo mismo mientras toca.
- En escritorio la galaxia queda a la derecha y el texto a la izquierda. En móvil la galaxia va centrada detrás del texto, más pequeña y atenuada, con el texto siempre legible.
- **Rendimiento:**
  - 40.000 partículas en escritorio y unas 15.000 en móvil o en equipos con pocos núcleos.
  - En móvil el bloom es más suave o se quita.
  - `pixelRatio` como máximo 1,5 en móvil.
  - La animación se pausa cuando la portada no se ve o la pestaña está oculta.
  - El código de Three.js se carga aparte (import dinámico) después de que se vea el texto.
- **Reduced-motion:** se muestra la galaxia quieta (un solo fotograma), sin bucle ni remolino.
- **Sin WebGL:** fondo degradado oscuro con un brillo violeta y el resto de la página normal.
- El título aparece letra a letra (desenfoque → nítido) y los botones son «magnéticos», como en el prototipo.

## 8. Páginas y contenido

Textos basados en `Contenido web actual.md`, reescritos más cortos, en primera persona y en francés correcto (sin palabras en español), aplicando las correcciones del CLAUDE.md.

### Navegación global
- **Menú fijo:** logo a la izquierda; Accueil · Webmaster · Applications · Contact; botón verde « WhatsApp » a la derecha. Fondo transparente sobre la portada que se vuelve oscuro y difuminado al hacer scroll. En móvil, menú hamburguesa a pantalla completa.
- **Footer:** logo, frase corta, WhatsApp (+212 639 083 315), email, Al Hoceima (Maroc), enlaces a las 4 páginas y © GoWebs.
- **Transiciones entre páginas** con Framer Motion (fundido corto). Al cambiar de página se vuelve arriba.
- **WhatsApp flotante:** botón redondo abajo a la derecha en todas las páginas menos Contact.

### Accueil
1. **Hero galaxia:** título « Du site vitrine à l'application de gestion. » (o la variante del CLAUDE.md: « Sites web & applications sur mesure pour votre entreprise »; el título final lo decide el builder entre estas dos y debe quedar en el archivo de textos). Subtítulo corto. Botones « Créer mon site web » → /webmaster y « Créer mon application » → /applications.
2. **Ce que je fais:** dos bloques grandes, distintos entre sí, Web y Applications, cada uno con 3-4 ejemplos concretos y un enlace a su página.
3. **Vous parlez directement avec votre développeur:** la foto + 2 párrafos en primera persona + botón « Écrire à Rafik sur WhatsApp ».
4. **Pourquoi travailler avec moi:** trato directo, precios transparentes (enlace a la calculadora), soporte de 30 días tras el lanzamiento y respuesta en menos de 24 h. No en 3 tarjetas idénticas.
5. **Comment ça marche:** 3 pasos en línea de tiempo: on en parle sur WhatsApp → je construis (avec validation à chaque étape) → mise en ligne + 30 jours de support. Se menciona el inicio en 48 h tras la confirmación.
6. **Cierre:** llamada a WhatsApp grande.

### Webmaster (/webmaster)
1. Cabecera corta y lista de servicios: site vitrine, e-commerce, portfolio, blog, réservation, espace membre, multilingue, SEO.
2. **« Exemples de réalisations possibles »:** 3 webs inventadas dentro de un marco de navegador (3 puntos y URL), hechas en HTML/CSS (no imágenes) y animadas al entrar en pantalla y con hover (scroll interno del mockup). Debajo, aviso claro: « Projets fictifs, créés pour illustrer ce que je peux réaliser. »
   - Restaurante **Dar Nour** (dar-nour.ma): cocina del Rif, menú y botón « Réserver sur WhatsApp ».
   - Tienda **Atlas Boutique** (atlas-boutique.ma): artesanía, rejilla de productos y carrito.
   - Riad **Riad Tamsamane** (riad-tamsamane.ma): habitaciones con vista al mar y buscador de fechas.
3. **Calculadora** (§9).
4. **Ce qui est inclus:** diseño responsive, SSL, formación para gestionar la web, 30 días de soporte, modificaciones razonables, integraciones WhatsApp / Google Maps / pagos online / reservas.
5. **Paiement:** 30 % lancement / 40 % version de démonstration / 30 % mise en ligne; 5 % de remise si se paga todo por adelantado.
6. **Délais:** vitrine 2-3 semanas, e-commerce 6-8 semanas; inicio en 48 h tras la confirmación.
7. **Après le lancement:** 30 días gratis y mantenimiento mensual desde 990 MAD/mes; Option Tranquillité (500 MAD) frente a Autonomie totale.
8. **Technologies:** WordPress, WooCommerce, React, Node.js, Laravel, Python.
9. **FAQ** (acordeón): qué incluye el precio (**el alojamiento NO está incluido**: desde 400 MAD/año + dominio desde 150 MAD/año), plazos, pagos, cambios durante el proyecto, tecnologías, mantenimiento, integraciones (solo las 4 ofrecidas; el resto sur devis), animaciones a medida. Se elimina lo que no existe (urgent, IA, campo de comentarios, partenaires financiers, 6 plazos sin intereses).
10. Llamada a WhatsApp.

### Applications (/applications)
1. Cabecera: apps a medida para gestionar el negocio.
2. **Tipos:** gestion de restaurant (commandes, menu, caisse), gestion de pharmacie (stock, ventes, fournisseurs), gestion d'entreprise / administrative, gestion de stock / inventaire, gestion de salle de sport, applications web et mobiles.
3. **« Exemples d'interfaces »:** 3 ventanas de app **una al lado de otra** (en fila en escritorio; en móvil, en carrusel deslizable), con marco de ventana de escritorio y **animadas**: cifras que suben, gráficos que se dibujan, filas que aparecen, un cursor que hace una acción. Son interfaces inventadas en HTML/CSS (no imágenes), con el aviso de «ficticio»:
   - **R-GYM, salle de sport:** miembros activos, entradas del día por huella (ZKTeco), abonos que vencen y pagos.
   - **Pharmacie:** stock, alertas de rotura, ventas de la semana y proveedores.
   - **Point de vente & gestion de stock:** caja con ticket que se va llenando, productos y existencias que bajan al vender.
4. **R-GYM** (producto real): debajo de las ventanas, un bloque compacto con lo que incluye: aplicación de escritorio (Python + CustomTkinter), biometría ZKTeco con varios terminales por IP/puerto, miembros y vencimientos con informes PDF, programas de entrenamiento, pagos y estadísticas, sincronización con los terminales, base SQLite, **licence à vie** sin suscripción y actualizaciones gratis. Un único botón: « Demander une démo » → **email** (mailto con asunto « Démo R-GYM »). El precio se pide en el bloque 5, como cualquier otra app.
5. **« Demandez votre devis »:** aquí es donde se pide el precio de cualquier app. El visitante elige el **tipo de aplicación** (Salle de sport / R-GYM, Pharmacie, Point de vente & stock, Restaurant, Gestion d'entreprise, Application web ou mobile, Autre), puede marcar el formato (ordinateur, web, mobile) y escribir una frase sobre su negocio. Botón « Demander le prix sur WhatsApp » → mensaje: « Bonjour GoWebs, je souhaite un devis pour une application : [type]. Format : … Mon activité : … ». Encima, el texto « Prix sur devis : chaque application est adaptée à votre activité. »
6. Proceso adaptado y llamada final.

### Contact (/contact)
- WhatsApp grande (principal), email y ubicación (Al Hoceima, Maroc).
- **Formulario:** Nom, Téléphone, Type de projet (Site web / Application / R-GYM / Autre), Message. Dos botones: « Envoyer sur WhatsApp » (principal: abre `wa.me` con los datos formateados) y « Envoyer par email » (mailto). Validación en línea: nombre y mensaje obligatorios, teléfono en formato marroquí flexible.

### 404
Página corta con la órbita del logo y un enlace a Accueil.

## 9. Calculadora de presupuesto

- Base 3.000 MAD. Los suplementos se suman (tabla del CLAUDE.md):
  - **Type** (uno): Vitrine 0 · E-commerce +5.000 · Portfolio −500 · Blog −1.000
  - **Pages** (uno): 1-5 0 · 6-10 +1.500 · 11-20 +3.500 · 20+ +6.000
  - **Design** (uno): Template adapté 0 · Sur mesure +3.000 · Premium +6.000
  - **SEO** (uno): Basique 0 · Avancé +2.500
  - **Extras** (varios): Multilingue +2.000 · Réservation +1.500 · Espace membre +3.000
- El importe se anima al cambiar (contador). Formato francés: « 6 500 MAD ».
- Debajo del precio: la estimación, los gastos anuales no incluidos (alojamiento desde 400 MAD/año, dominio desde 150 MAD/año), Autonomie totale y Option Tranquillité (500 MAD únicos).
- La lógica de precios va en un único archivo de datos con tests unitarios (sumas y combinaciones).
- **« Discuter de ce devis »** abre WhatsApp con:
  `Bonjour GoWebs, je souhaite un devis pour un site web.\nType : …\nPages : …\nDesign : …\nSEO : …\nOptions : …\nEstimation : X MAD`

## 10. Datos de contacto

- WhatsApp: +212 639 083 315 → `https://wa.me/212639083315?text=…` (texto codificado en la URL). Todos los mensajes empiezan por « Bonjour GoWebs ».
- Email: **contact@gowebs.site (provisional)**. Hay que confirmarlo con el usuario antes del primer push a `main`. Debe estar en un único sitio del código.

## 11. Organización del texto

Todos los textos visibles en `src/content/fr.ts` (objeto tipado por página), para poder añadir `ar.ts` (RTL) y `en.ts` más adelante sin tocar los componentes. Datos de precios y contacto en `src/content/` o `src/config/`.

## 12. SEO y técnica

- `lang="fr"`, title y description por página, Open Graph con imagen compartida, favicon desde el logo, `robots.txt`, `sitemap.xml` y JSON-LD `LocalBusiness` (Al Hoceima, teléfono, email).
- Fuentes autoalojadas (o Google Fonts con `display=swap` y preconnect).
- Objetivo de Lighthouse en móvil: rendimiento ≥ 80 con la galaxia, accesibilidad ≥ 95.

## 13. Lo que queda para quien construya

- Microcopy exacto en francés dentro de las reglas del §6.
- Estructura de carpetas y componentes, y diseño interno exacto de cada mockup inventado.
- Ajuste fino de partículas, bloom y tamaños según las pruebas en móvil.
- Iconos SVG propios.
- Elegir el título del hero entre las dos opciones del §8.

---

## 14. Rediseño v2 «Encre» (17/12/2026) — sustituye §5 y partes de §6–§8

**Por qué:** el usuario vio la web terminada y dijo que «se ve hecha con IA». Señaló cuatro causas: los colores y brillos (azul noche, degradado cian-violeta, manchas de luz), la estructura repetida (título, párrafo gris, tarjeta redondeada, lista ✓ y CTA centrado con brillo), los textos genéricos y la tipografía Michroma.

**Se conserva (con el estilo nuevo):** la galaxia de partículas y su secuencia de formas, la foto con el bloque en primera persona, la calculadora y las ventanas animadas de apps. La lógica, las rutas, el SEO y los tests siguen igual.

**Identidad visual nueva (maqueta aprobada: `.superpowers/brainstorm/1828-1797544982/content/direcciones-v5.html`, opción A):**
- Colores: fondo blanco `#FFFFFF`, tinta `#0B0B0C`, texto secundario `#55575E`, líneas `#E6E6E8`, un único acento **azul Majorelle `#2340E8`**. WhatsApp sigue en verde `#25D366`, pero solo como punto o icono. Sin degradados, sin brillos, sin sombras grandes.
- Tipografía: títulos en **Archivo** (800, ancho ~108, interletraje cerrado); texto en Inter. Se elimina Michroma, también en el logo, que pasa a «GoWebs» en Archivo con la órbita en tinta y el punto en azul.
- Botones: principal azul liso con esquinas de 4 px; secundario como enlace subrayado; WhatsApp como píldora negra con un punto verde.
- Maquetación editorial: mucho espacio en blanco, líneas finas entre secciones y una etiqueta pequeña al margen izquierdo en minúsculas (« Qui suis-je », « Votre devis »…) en vez de títulos con brillo. Cada sección con su propia forma. Las opciones de la calculadora pasan a ser palabras subrayadas en lugar de tarjetas, y el precio va grande en azul.
- Galaxia: puntos de tinta negra y azul sobre blanco, sin bloom. **Sin interacción con el ratón** (petición del usuario): solo gira y cambia de forma.
- Mockups de apps: las ventanas pueden seguir oscuras por dentro (son pantallas de software), pero el marco y el entorno pasan a ser claros.

**Textos: voz real del usuario (datos dados por él, no inventar más):**
- Más de 10 años creando sitios web y aplicaciones.
- R-GYM ya funciona en varias salas de sport (sin cifra ni nombres).
- Habla con sus clientes en français, darija y español.
- Ha trabajado para commerces et entreprises locales (sin nombres).
- Su frase: « L'image de votre entreprise, c'est ce qui compte. »
- Primera persona, frases cortas y concretas, sin palabras de marketing.
