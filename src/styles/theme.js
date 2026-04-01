// Colores del tema retro
export const colors = {
  primary: '#00ff41',
  background: '#001a00',
  black: '#000',
  white: '#fff',
  userColor: '#3cff00',
  errorColor: '#00ff22',
};

// Opacidades reutilizables
export const opacity = {
  full: 1,
  high: 0.9,
  medium: 0.7,
  low: 0.5,
  veryLow: 0.3,
  scanline: 0.3,
};

// Tipografía
export const fonts = {
  primary: "'Courier New', 'Consolas', monospace",
};

// Tamaños de fuente
export const fontSizes = {
  tiny: '12px',
  small: '14px',
  base: '16px',
  medium: '18px',
  large: '20px',
  xlarge: '24px',
  xxlarge: '28px',
  huge: '32px',
  massive: '40px',
  logo: '280px',
};

// Espaciados
export const spacing = {
  xs: '5px',
  sm: '10px',
  md: '15px',
  lg: '20px',
  xl: '30px',
  xxl: '40px',
  xxxl: '50px',
};

// Bordes
export const borders = {
  thin: '2px',
  medium: '4px',
  thick: '8px',
  radius: {
    small: '5px',
    medium: '8px',
    large: '15px',
    xlarge: '30px',
  },
};

// Sombras
export const shadows = {
  glow: (color = colors.primary, intensity = 0.5) => 
    `0 0 20px rgba(0, 255, 65, ${intensity})`,
  glowStrong: `0 0 30px rgba(0, 255, 65, 0.5)`,
  glowInset: `inset 0 0 50px rgba(0, 255, 65, 0.3), 0 0 30px rgba(0, 255, 65, 0.5)`,
  text: `0 0 10px ${colors.primary}`,
  textStrong: `0 0 10px ${colors.primary}, 0 0 20px ${colors.primary}`,
  button: `0 0 20px rgba(0, 255, 65, 0.8), inset 0 0 10px rgba(0, 255, 65, 0.3)`,
};

// Gradientes
export const gradients = {
  scanlines: 'repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(0, 0, 0, 0.3) 2px, rgba(0, 0, 0, 0.3) 4px)',
  ibmStripes: 'repeating-linear-gradient(0deg, #00ff41 0px, #00ff41 22px, #000 22px, #000 30px)',
};

// Duraciones de animación
export const durations = {
  fast: '0.15s',
  normal: '0.5s',
  slow: '1s',
  verySlow: '1.5s',
  extraSlow: '2s',
};
