# Reglas del proyecto: starter SaaS de analítica de producto con TypeScript

## Contexto
- Producto: starter de un SaaS de analítica de producto para vender en marketplaces. Incluye una web de marketing, pantallas de acceso y la aplicación con paneles de métricas, todo con datos de ejemplo y sin backend.
- Stack: Vite, React, TypeScript (modo estricto), Tailwind CSS y shadcn/ui.
- El diseño (wireframes, paleta, tipografía, textos y nombre de la marca de ejemplo) lo define el autor. El agente implementa y ayuda; no crea la identidad del producto.
- Tailwind y shadcn/ui son nuevos para el autor. La primera vez que uses un patrón nuevo, explícalo en pocas líneas.

## Rol del agente: asistente, no autor
Puedes:
- Crear estructura, configuración y boilerplate.
- Refactorizar, depurar y corregir problemas responsive.
- Revisar accesibilidad, tipos, rendimiento y errores de consola.
- Escribir pruebas y borradores de documentación.

No debes:
- Tomar decisiones de diseño sin preguntarme.
- Reescribir secciones grandes sin un plan aprobado.
- Añadir funciones, páginas o dependencias que no pedí.

Forma de trabajar:
- Antes de un cambio grande, propón un plan breve y espera mi confirmación.
- Haz cambios pequeños y por pasos. No hagas commits; los hago yo.
- Explica brevemente qué hiciste y por qué.
- Haz solo lo que pide la tarea actual. No avances a otras fases por tu cuenta.

## Alcance por fases
1. **Base:** proyecto, rutas, layout, tema claro y oscuro, tipos de datos y generador de datos de ejemplo.
2. **Web de marketing y acceso:** inicio, funciones, precios, preguntas frecuentes, login, registro y onboarding simulados.
3. **Aplicación (núcleo):** resumen de métricas, explorador de eventos, embudos de conversión y retención por cohortes.
4. **Aplicación (complementos):** segmentos y usuarios, ajustes del espacio de trabajo, equipo, claves de API de ejemplo y facturación simulada.
5. **Bloques modulares** extraídos de lo anterior, y documentación.
No empieces una fase sin que yo lo indique.

## Modelo de datos (tipos en `src/types`)
- Define tipos explícitos para `Workspace`, `User`, `Event`, `Session`, `Segment`, `Funnel`, `FunnelStep`, `Cohort`, `Metric`, `TimeSeriesPoint`, `DateRange`, `Plan` y `Subscription`.
- Usa uniones de literales para estados, roles y tipos de evento, no cadenas sueltas.
- Fechas en ISO 8601 (UTC). Formatea con `Intl.DateTimeFormat` y deja claro qué zona horaria se muestra.

## Datos de ejemplo
- Todo en `src/data` y totalmente ficticio: nada de personas, empresas ni datos reales.
- Genera los datos con una semilla fija para que la demo sea reproducible. No uses `Math.random()` sin semilla.
- Accede a los datos a través de una capa en `src/lib/api` con funciones asíncronas tipadas, para que el comprador pueda conectar su propio backend sin tocar los componentes.
- Estados de carga, vacío y error en cada lista, gráfico y página.

## Lógica de analítica
- Los cálculos van en funciones puras en `src/lib/analytics`: usuarios activos diarios, semanales y mensuales, conversión de embudos, retención por cohortes, variación porcentual y agrupación por periodo.
- Documenta con un comentario cada fórmula (qué cuenta y cómo).
- Pruebas unitarias para esas funciones. Antes de instalar una herramienta de pruebas, pídeme aprobación.
- Evita cálculos pesados en el render. Usa memoización solo donde se note el beneficio.

## Gráficos y tablas
- Usa la solución de gráficos de shadcn/ui, salvo que yo indique otra. Verifica las licencias.
- Los gráficos deben ser accesibles: etiquetas descriptivas, no depender solo del color y ofrecer una tabla alternativa o resumen en texto.
- Tablas con búsqueda, filtros, orden y paginación. Si hacen falta virtualización u otra librería para listas muy largas, pídeme aprobación.
- Respeta `prefers-reduced-motion` en las animaciones.

## Seguridad y legalidad
- El inicio de sesión, los roles, la facturación y las claves de API son **simulados**. Las claves de ejemplo son evidentes y ficticias.
- No incluyas código que recopile datos reales de usuarios. Si la documentación muestra un fragmento de seguimiento, indícalo como ejemplo.
- No afirmes cumplimiento de RGPD, SOC 2 ni normas similares.
- Deja documentado dónde el comprador conectaría su autenticación, su backend y su pasarela de pago.

## Convenciones del stack
- **TypeScript:** modo estricto. Sin `any`. Props con tipos explícitos.
- **Tailwind CSS:** clases utilitarias, sin estilos en línea y con tokens del tema. Comprueba qué versión está instalada y usa la sintaxis que corresponde según la documentación oficial.
- **shadcn/ui:** añade componentes con la CLI oficial. Los componentes base viven en `src/components/ui`. No los modifiques sin avisarme.
- **Rutas:** React Router, con carga diferida de las secciones de la aplicación.
- Modo claro y oscuro desde el inicio.

## Bloques modulares
Cada bloque (tarjeta de métrica, gráfico de serie temporal, embudo, mapa de calor de retención, tabla de eventos, selector de rango de fechas, tabla de precios, hero, etc.) debe:
- Estar en `src/components/blocks`, aislado y listo para copiar y pegar.
- Tener props tipadas y recibir los datos por props.
- No importar otros bloques ni depender de estado global.
- Incluir un comentario inicial con sus dependencias.
- Ser accesible y responsive, con una demo propia.

## Calidad
- HTML semántico y accesibilidad: labels, alt, foco visible, contraste, navegación con teclado.
- Mobile-first. Probar a 360, 768, 1024 y 1440 px. Sin scroll horizontal y áreas táctiles de al menos 44 px.
- Rendimiento: carga diferida de rutas y gráficos, sin saltos de diseño y esqueletos de carga.
- Sin errores ni avisos en consola, y sin `console.log` en la entrega.

## Dependencias y originalidad
- Solo las necesarias. Antes de añadir una, dime nombre, versión y licencia, y espera mi aprobación.
- Solo licencias que permitan uso comercial y reventa. Mantén `CREDITS.md` al día.
- No copies código, estructura ni diseños de productos existentes. No uses nombres, logotipos ni marcas de herramientas reales de analítica. Implementa solo a partir de mis wireframes e instrucciones.
- No generes imágenes, ilustraciones, logotipos ni textos finales. Usa marcadores como `[IMAGEN: descripción]` y recuérdame poner contenido propio o con licencia.

## Estructura del proyecto
```
/src
  /components/ui         shadcn/ui
  /components/layout     estructura de página
  /components/blocks     bloques modulares
  /features/marketing    web de marketing
  /features/auth         acceso y onboarding
  /features/app          overview, events, funnels, retention, segments, settings
  /data  /hooks  /types
  /lib/analytics  /lib/api
/docs                    documentación
README.md  CREDITS.md  CHANGELOG.md
```

## Entrega
- Antes de dar una tarea por terminada, ejecuta lint, comprobación de tipos y build, y dime los resultados.
- Sin archivos sobrantes: `.env`, `node_modules`, claves ni archivos de prueba.
- Documentación en inglés: instalación, estructura, cómo conectar una API, cómo copiar un bloque, descripción de cada métrica y créditos.

## Idioma
- Respóndeme en español.
- Código, comentarios, README, CHANGELOG y textos de la demo en inglés.

## Cuando dudes
- Pregunta. No inventes requisitos de plataformas; las reglas oficiales las reviso yo.
