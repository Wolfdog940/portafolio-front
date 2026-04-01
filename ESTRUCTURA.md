# Portafolio OUM - Estructura del Proyecto

## 📁 Estructura de Carpetas

```
src/
├── components/
│   ├── screens/          # Pantallas principales de la aplicación
│   │   ├── WelcomeScreen.jsx       # Pantalla inicial con logo OUM
│   │   ├── LoadingScreen.jsx       # Pantalla de carga del sistema
│   │   ├── MatrixScreen.jsx        # Efecto Matrix con lluvia de caracteres
│   │   ├── FlashScreen.jsx         # Parpadeo retro de transición
│   │   └── SystemScreen.jsx        # Sistema operativo con terminal
│   │
│   ├── shared/           # Componentes reutilizables
│   │   ├── RetroBox.jsx            # Contenedor con borde verde redondeado
│   │   ├── Scanlines.jsx           # Efecto de líneas de escaneo CRT
│   │   ├── Terminal.jsx            # Terminal CMD interactiva
│   │   └── ChatWindow.jsx          # Ventana completa del chat
│   │
│   └── chat/             # Componentes específicos del chat
│       ├── Avatar.jsx              # Avatar de Oscar con animaciones
│       ├── ChatMessages.jsx        # Lista de mensajes del chat
│       └── ChatInput.jsx           # Input del usuario
│
├── hooks/                # Hooks personalizados (lógica de negocio)
│   ├── useLoading.js               # Manejo de la pantalla de carga
│   ├── useTerminal.js              # Lógica del terminal y comandos
│   └── useChat.js                  # Lógica del chat y mensajes
│
├── styles/               # Configuración de estilos
│   ├── theme.js                    # Colores, fuentes, espaciados, sombras
│   └── animations.js               # Keyframes y animaciones reutilizables
│
├── utils/                # Utilidades y constantes
│   └── constants.js                # Constantes globales del proyecto
│
├── assets/               # Recursos estáticos
│   └── imagenesChat/               # Imágenes del avatar de Oscar
│       ├── sonriendo.png
│       ├── hablando.png
│       └── serio.png
│
├── App.jsx               # Componente principal (solo orquestación)
└── main.jsx              # Punto de entrada de React

```

## 🎯 Principios Aplicados

### SOLID
- **Single Responsibility**: Cada componente tiene una única responsabilidad
- **Open/Closed**: Los componentes son extensibles mediante props
- **Liskov Substitution**: Los componentes son intercambiables
- **Interface Segregation**: Props específicas para cada componente
- **Dependency Inversion**: Uso de hooks para abstraer la lógica

### DRY (Don't Repeat Yourself)
- Estilos centralizados en `theme.js` y `animations.js`
- Constantes globales en `constants.js`
- Componentes reutilizables (`RetroBox`, `Scanlines`, `Terminal`)
- Hooks personalizados para lógica compartida

### Buenas Prácticas
- Separación de concerns (UI, lógica, estilos, constantes)
- Componentes pequeños y enfocados
- Props descriptivas y tipadas implícitamente
- Nombres claros y descriptivos
- Estructura modular y escalable

## 🔧 Uso de Componentes

### App.jsx
Componente principal que solo orquesta las diferentes pantallas. No contiene lógica de negocio, solo estados de navegación y renderizado condicional.

### Hooks Personalizados

**useLoading**: Maneja el progreso y los mensajes de la pantalla de carga
```javascript
const { loading, progress, loadingText } = useLoading();
```

**useTerminal**: Maneja todos los comandos del terminal
```javascript
const {
  currentPath,
  commandHistory,
  currentCommand,
  setCurrentCommand,
  handleKeyPress,
  resetConfirmation,
} = useTerminal();
```

**useChat**: Maneja la lógica del chat con Oscar
```javascript
const {
  chatMessages,
  userInput,
  setUserInput,
  oscarTyping,
  currentAvatar,
  handleChatKeyPress,
  resetChat,
} = useChat(showChat);
```

## 🎨 Sistema de Estilos

Todos los estilos están centralizados en `src/styles/theme.js`:
- Colores
- Fuentes
- Tamaños de fuente
- Espaciados
- Bordes
- Sombras
- Gradientes
- Opacidades

Las animaciones están en `src/styles/animations.js`:
- Keyframes reutilizables
- Combinaciones de animaciones

## 📝 Constantes

Todas las constantes están en `src/utils/constants.js`:
- Mensajes del sistema
- Configuración de componentes
- Respuestas del chat
- Comandos disponibles
- Información del sistema

## 🚀 Comandos Disponibles

```bash
npm install    # Instalar dependencias
npm run dev    # Iniciar servidor de desarrollo
npm run build  # Compilar para producción
npm run preview # Previsualizar build de producción
```

## 📦 Dependencias

- **React 18.3.1**: Framework principal
- **Material-UI v6.1.0**: Componentes de UI
- **Vite 8.0.1**: Build tool y dev server
- **@emotion/react & @emotion/styled**: Styled components para MUI

## 🎭 Características

- ✅ Diseño retro estilo terminal DOS/IBM
- ✅ Efecto Matrix con lluvia de caracteres
- ✅ Terminal CMD funcional con comandos reales
- ✅ Chat interactivo con avatar animado
- ✅ Efectos CRT (scanlines, flicker, blur)
- ✅ Transiciones suaves entre pantallas
- ✅ Código modular y mantenible
- ✅ Separación de concerns
- ✅ Componentes reutilizables
- ✅ Hooks personalizados
- ✅ Estilos centralizados
