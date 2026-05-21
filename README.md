# Dex Laboratory

Pokédex desarrollada con React, Vite, Redux Toolkit Query, Redux Persist y styled-components.

La aplicación permite explorar Pokemon, ver detalles, buscar y filtrar, comparar estadísticas y armar equipos persistentes.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

Instalar dependencias:

```bash
npm install
```

## Ejecución

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Generar una build de producción:

```bash
npm run build
```

Previsualizar la build de producción localmente:

```bash
npm run preview
```

Ejecutar los tests:

```bash
npm test -- --run
```

Ejecutar tests con cobertura:

```bash
npm run test:coverage
```

Ejecutar lint:

```bash
npm run lint
```

## Decisiones Técnicas

### React + Vite

Se eligió Vite por su velocidad en desarrollo, su configuración simple y sus builds de producción directas. React Router se utiliza para manejar la navegación entre las páginas principales: inicio, detalle, equipo, comparación y página no encontrada.

### Manejo De Estado

Redux Toolkit se utiliza para el estado global porque la app comparte información entre varias pantallas:

- cache de la API de Pokemon
- estado de los equipos
- equipo activo
- validaciones de pertenencia al equipo

La lógica de equipos vive en un slice dedicado, lo que permite mantener acciones y selectores claros, reutilizables y fáciles de testear.

### Capa De API Y Cache

La integración con PokeAPI está implementada con RTK Query en `src/api/pokemonApi.js`.

Decisiones principales de cache:

- `keepUnusedDataFor: 7200` mantiene la mayoría de los datos de Pokemon en cache durante dos horas.
- `getAllPokemonNames` y `getTypes` usan `keepUnusedDataFor: 86400` porque son datos muy estables y se reutilizan en distintas partes de la app.
- `refetchOnMountOrArgChange: false` evita requests innecesarios al navegar entre pantallas.
- `refetchOnFocus: false` evita recargas automáticas al volver al tab del navegador.
- Las respuestas de la API se transforman en la capa de datos para que los componentes reciban estructuras simples y listas para renderizar.

Esta estrategia mejora la experiencia de navegación y reduce llamadas repetidas a una API pública cuyos datos cambian muy poco.

### Persistencia

Redux Persist se utiliza únicamente para el slice de equipos.

Datos persistidos:

- equipos creados
- nombres de equipos
- miembros de cada equipo
- id del equipo activo

Los datos remotos de la API no se persisten en local storage. RTK Query ya maneja cache en memoria, y persistir respuestas remotas agregaría complejidad por datos potencialmente desactualizados sin aportar demasiado valor para este challenge.

### Tests

Vitest se utiliza como framework de testing. La suite actual cubre la lógica de mayor riesgo:

- transformaciones de respuestas de la API
- reducers y selectores del equipo
- cálculos de estadísticas
- helpers de formato

Los tests están ubicados en `tests/unit` para mantenerlos separados del código de implementación y permitir una estructura clara.

### Estilos

styled-components se utiliza para estilos por componente y valores basados en tema. Esto permite mantener los estilos cerca de cada componente, pero conservando tokens compartidos mediante el theme.

## Mejoras Futuras

- Agregar un test de integración simple para el flujo principal: buscar un Pokemon, abrir el detalle y agregarlo al equipo.
- Sumar tests de componentes para las piezas más interactivas, como `PokemonCard`, `SearchBar`, `FilterBar` y `TeamPanel`.
- Mejorar todavía más el code splitting si la pantalla de comparación crece, especialmente por dependencias de gráficos.
- Agregar recuperación visible ante errores de PokeAPI, por ejemplo botones de reintento en estados vacíos o de error.
- Persistir preferencias de usuario si se agregan configuraciones nuevas, manteniendo la cache de API dentro de RTK Query.
- Sumar validaciones de accesibilidad para navegación por teclado en búsqueda, filtros, modales y ordenamiento del equipo.