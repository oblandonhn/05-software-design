# Visualizador Interactivo de Patrones de Diseño

Una aplicación web interactiva construida con React para aprender y visualizar Patrones de Diseño de Software y Code Smells.

## Características

- **Visualización de Código**: Ejemplos de código con resaltado de sintaxis.
- **Interactividad**: Desafíos interactivos para identificar problemas en el código (anti-patrones).
- **Navegación**: Recorrido paso a paso por diferentes temas.
- **Categorías**:
  - Patrones Creacionales (Factory Method, Singleton, Builder, etc.)
  - Patrones Estructurales (Adapter, Decorator, Facade, etc.)
  - Patrones de Comportamiento (Observer, Strategy, Command, etc.)
  - Code Smells (Bloaters, OO Abusers, Change Preventers, Dispensables)

## Requisitos Previos

- Node.js (versión 20 o superior recomendada)
- pnpm

## Instalación

1.  Clona o descarga este repositorio.
2.  Navega a la carpeta del proyecto.
3.  Instala las dependencias:

```bash
pnpm install
```

## Ejecución

Para iniciar el servidor de desarrollo local:

```bash
pnpm run dev
```

La aplicación estará disponible típicamente en `http://localhost:5173`.

## Tecnologías Utilizadas

- **React**: Biblioteca para construir interfaces de usuario.
- **Vite**: Herramienta de construcción rápida y servidor de desarrollo.
- **react-syntax-highlighter**: Para el resaltado de código.
- **canvas-confetti**: Para efectos de celebración en los desafíos.
