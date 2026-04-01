# Portafolio con React y Material-UI

Este es un proyecto de portafolio creado con React, TypeScript y Material-UI (MUI).

## 🚀 Características

- ⚛️ React 18 con TypeScript
- 🎨 Material-UI (MUI) v6 para componentes UI
- ⚡ Vite para desarrollo rápido
- 🌙 Modo oscuro/claro
- 📱 Diseño responsive
- 🎯 Componentes modernos de MUI

## 📦 Instalación

Las dependencias ya están instaladas. Si necesitas reinstalarlas:

```bash
npm install
```

## 🛠️ Comandos disponibles

### Modo desarrollo
```bash
npm run dev
```
Inicia el servidor de desarrollo en http://localhost:5173

### Build de producción
```bash
npm run build
```
Crea una versión optimizada para producción en la carpeta `dist`

### Preview de producción
```bash
npm run preview
```
Previsualiza el build de producción

## 📁 Estructura del proyecto

```
portafolio/
├── src/
│   ├── App.tsx          # Componente principal con ejemplos de MUI
│   ├── main.tsx         # Punto de entrada de la aplicación
│   └── index.css        # Estilos globales
├── public/              # Archivos estáticos
├── index.html           # HTML principal
├── vite.config.ts       # Configuración de Vite
├── tsconfig.json        # Configuración de TypeScript
└── package.json         # Dependencias y scripts
```

## 🎨 Componentes MUI incluidos

- **AppBar**: Barra de navegación superior
- **Container**: Contenedor responsive
- **Box**: Componente de layout flexible
- **Typography**: Componentes de texto
- **Button**: Botones estilizados
- **Card**: Tarjetas para proyectos
- **Grid**: Sistema de grid responsive
- **IconButton**: Botones con iconos
- **Icons**: Material Icons (@mui/icons-material)

## 🌙 Tema

El proyecto incluye un sistema de temas personalizable con modo oscuro/claro. Puedes modificar el tema en el archivo `App.tsx`:

```typescript
const theme = createTheme({
  palette: {
    mode: darkMode ? 'dark' : 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});
```

## 📝 Personalización

1. **Modifica el contenido** en `src/App.tsx`
2. **Agrega nuevos componentes** en la carpeta `src/`
3. **Personaliza los estilos** en `src/index.css`
4. **Cambia los colores del tema** en el `createTheme()`

## 📚 Recursos

- [Documentación de React](https://react.dev)
- [Documentación de Material-UI](https://mui.com)
- [Documentación de Vite](https://vitejs.dev)
- [Documentación de TypeScript](https://www.typescriptlang.org)

## 🚀 Próximos pasos

- Añade tus proyectos reales
- Integra rutas con React Router
- Conecta con una API backend
- Despliega en Vercel, Netlify o GitHub Pages
