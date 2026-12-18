# Lecturas para Todos

Aplicación web para la biblioteca "Lecturas para Todos". Permite ver los libros por género, cuántas copias están prestadas y disponibles, quién las tiene, y los usuarios con sus préstamos y fechas. No tiene login y solo muestra información: no crea, modifica ni elimina datos.

- **Autor:** Renato Aravena
- **Asignatura:** Desarrollo Frontend II (PFY2202), Evaluación Final Transversal
- **Repositorio:** <https://github.com/renatoaravena/biblioteca-renato-aravena-PFY2202>

![Página de inicio](docs/capturas/01-inicio.png)

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| React 18 + Vite 5 | Interfaz y servidor de desarrollo |
| React Router DOM 6 | Navegación entre páginas |
| React Redux + Redux Toolkit | Estado global: libros y género elegido |
| Tailwind CSS 4 | Estilos y diseño responsivo |
| Mock Service Worker (MSW 2) | Backend mock, en el navegador y en las pruebas |
| API REST mock | Catálogo de libros |
| Apollo Client 3 + GraphQL | Usuarios con sus préstamos y detalle de cada libro |
| Jest + React Testing Library | Pruebas unitarias y de integración |
| Cypress | Pruebas end-to-end (E2E) |
| ESLint | Revisión del código |

## Cómo ejecutarlo

Requisitos: Node.js 22, 24 o 26, y npm.

```bash
git clone https://github.com/renatoaravena/biblioteca-renato-aravena-PFY2202.git
cd biblioteca-renato-aravena-PFY2202
npm install
npm run dev
```

Abrir <http://localhost:5173>. No se necesita un servidor aparte: MSW responde las peticiones dentro del navegador.

### Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia la app en modo desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción localmente |
| `npm run lint` | Revisa el código con ESLint |
| `npm test` | Ejecuta las pruebas con Jest |
| `npm run test:coverage` | Ejecuta Jest y muestra la cobertura |
| `npm run e2e` | Levanta la app y ejecuta Cypress en consola |
| `npm run e2e:coverage` | Igual que `e2e`, y falla si la cobertura baja del 50% |
| `npm run dev:e2e` | Inicia la app midiendo cobertura, para usarla con Cypress abierto |
| `npm run cypress:open` | Abre Cypress en modo gráfico |
| `npm run deploy` | Publica el sitio en la rama `gh-pages` |

Si Cypress avisa que no encuentra su ejecutable, se instala con `npx cypress install`.

## Requisitos del caso

| Requisito | Dónde se cumple |
| --- | --- |
| Usuarios con sus libros prestados (título, autor, ISBN) y fechas de préstamo y devolución | Página Usuarios |
| Filtro por género | Página Libros y accesos por género en Inicio |
| Máximo 10 libros por género | Página Libros. Novela tiene 12 títulos en el mock y muestra 10 |
| Copias prestadas y disponibles de cada libro | Tarjeta y detalle del libro |
| Usuarios que tienen copias prestadas | Tarjeta y detalle del libro |
| Sin login | La ruta `/` abre la página principal |
| Solo lectura | El mock solo expone consultas |
| Backend mock con REST y GraphQL | Carpeta `src/mocks/` |

## Estructura del proyecto

```
cypress/e2e/biblioteca.cy.js  # pruebas E2E
docs/capturas/                # capturas de la aplicación
public/mockServiceWorker.js   # service worker de MSW
src/
  main.jsx                    # inicia MSW y renderiza la app con sus proveedores
  App.jsx                     # rutas
  index.css                   # Tailwind y paleta de colores
  components/                 # Navbar, Estante, FiltroGenero, LibroCard, FilaPrestamo, Dato, Cargando, MensajeError
  pages/                      # Inicio, Libros, LibroDetalle, Usuarios, NoEncontrada
  store/                      # store de Redux y slice de libros
  services/api.js             # llamada a la API REST
  graphql/                    # cliente de Apollo y consultas
  mocks/                      # datos, esquema GraphQL y handlers del backend mock
  utils/formato.js            # formato de fechas
```

Cada prueba unitaria (`*.test.js` / `*.test.jsx`) está junto al archivo que prueba.

## Cómo funciona

### Rutas (React Router)

Las rutas van después del `#`, por ejemplo `http://localhost:5173/#/libros`. Se usa `HashRouter` porque GitHub Pages daría error 404 al recargar una ruta interna.

| Ruta | Página | Datos |
| --- | --- | --- |
| `/` | Inicio: resumen y géneros | REST + Redux |
| `/libros` | Libros por género, con filtro | REST + Redux |
| `/libros/:id` | Detalle del libro y quién lo tiene | GraphQL |
| `/usuarios` | Usuarios con sus préstamos | GraphQL |
| `*` | Página no encontrada | |

### Estado (Redux)

`store/librosSlice.js` guarda la lista de libros, el estado de la carga y el género elegido.

- `cargarLibros` pide los libros a la API REST. Si ya están cargados no repite la petición.
- `seleccionarGenero` cambia el filtro. Como está en Redux, se mantiene al navegar entre páginas.
- `selectCatalogo` agrupa los libros por género y deja un máximo de 10 en cada uno.
- `selectCatalogoVisible` aplica el filtro y `selectResumen` calcula los totales del inicio.

Los datos de GraphQL no se copian a Redux: los guarda la caché de Apollo.

### Backend mock (MSW)

- `data.js`: libros, usuarios y préstamos. Los ISBN y los usuarios son ficticios.
- `resolvers.js`: esquema GraphQL y funciones que relacionan los datos. Las copias prestadas se cuentan desde los préstamos no devueltos, así REST y GraphQL siempre coinciden.
- `handlers.js`: define `GET /api/libros` (REST) y responde las consultas enviadas a `/graphql`.
- `browser.js` usa los handlers en el navegador y `server.js` en Jest.

Las fechas se calculan respecto del día actual para que siempre haya préstamos vigentes y atrasados. Un préstamo puede estar `Vigente`, `Atrasado` o `Devuelto`. En los devueltos, la fecha de devolución es el día en que se entregó el libro.

### Estilos (Tailwind CSS)

La paleta de maderas y papel se define con `@theme` en `index.css` (`nogal`, `caoba`, `roble`, `miel`, `crema`, etc.) y se usa como clases, por ejemplo `bg-nogal`. Las grillas cambian de 1 a 3 columnas según el ancho de pantalla.

## Pruebas unitarias

Se usan Jest y React Testing Library. MSW responde las peticiones con los mismos datos de la app, y los errores se prueban reemplazando un handler con `server.use(...)`.

Resultado de `npm run test:coverage` (29 pruebas, mínimo exigido 70%):

| % Stmts | % Branch | % Funcs | % Lines |
| --- | --- | --- | --- |
| 100 | 100 | 100 | 100 |

La medición no incluye `main.jsx`, los mocks ni los archivos de apoyo a las pruebas. El reporte queda en `coverage/lcov-report/index.html`.

## Pruebas E2E

Las 7 pruebas de `cypress/e2e/biblioteca.cy.js` revisan el inicio, el máximo de 10 por género, el filtro, el detalle del libro, los préstamos por usuario y los mensajes de error.

`vite --mode e2e` instrumenta el código con `vite-plugin-istanbul` y `@cypress/code-coverage` reúne los resultados. Resultado de `npm run e2e:coverage` (mínimo exigido 50%):

| % Stmts | % Branch | % Funcs | % Lines |
| --- | --- | --- | --- |
| 96.29 | 76.92 | 96.77 | 97.05 |

La medición no incluye los mocks. El reporte queda en `coverage-e2e/index.html`.

Para verlas en modo gráfico:

```bash
npm run dev:e2e        # terminal 1
npm run cypress:open   # terminal 2
```

## Publicar en GitHub Pages

```bash
npm run deploy
```

Compila el proyecto y sube `dist` a la rama `gh-pages`. La primera vez hay que ir a **Settings > Pages** en GitHub y elegir la rama `gh-pages`, carpeta `/root`.

## Capturas

| Libros | Usuarios |
| --- | --- |
| ![Libros](docs/capturas/02-libros.png) | ![Usuarios](docs/capturas/05-usuarios.png) |
