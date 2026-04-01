// Animaciones reutilizables para los componentes

export const keyframes = {
  fadeIn: {
    '@keyframes fadeIn': {
      from: { opacity: 0, transform: 'scale(0.8)' },
      to: { opacity: 1, transform: 'scale(1)' },
    },
  },

  flicker: {
    '@keyframes flicker': {
      '0%': { opacity: 0.98 },
      '100%': { opacity: 1 },
    },
  },

  pulse: {
    '@keyframes pulse': {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.5 },
    },
  },

  blink: {
    '@keyframes blink': {
      '0%, 49%': { opacity: 1 },
      '50%, 100%': { opacity: 0 },
    },
  },

  slideIn: {
    '@keyframes slideIn': {
      '0%': { 
        opacity: 0,
        transform: 'translateY(-20px)',
      },
      '100%': { 
        opacity: 1,
        transform: 'translateY(0)',
      },
    },
  },

  typeIn: {
    '@keyframes typeIn': {
      '0%': { opacity: 0 },
      '100%': { opacity: 1 },
    },
  },

  fall: {
    '@keyframes fall': {
      '0%': { transform: 'translateY(-150%)' },
      '100%': { transform: 'translateY(100vh)' },
    },
  },

  fadeOutMatrix: {
    '@keyframes fadeOutMatrix': {
      '0%': { 
        opacity: 1,
        filter: 'brightness(1)',
      },
      '100%': { 
        opacity: 0,
        filter: 'brightness(0.3)',
      },
    },
  },

  fadeInSystem: {
    '@keyframes fadeInSystem': {
      '0%': { 
        opacity: 0,
        filter: 'brightness(2)',
      },
      '100%': { 
        opacity: 1,
        filter: 'brightness(1)',
      },
    },
  },

  flash: {
    '@keyframes flash': {
      '0%': { 
        backgroundColor: '#001a00',
        opacity: 1,
      },
      '50%': { 
        backgroundColor: '#00ff41',
        opacity: 1,
      },
      '100%': { 
        backgroundColor: '#ffffff',
        opacity: 0.9,
      },
    },
  },

  buttonPulse: {
    '@keyframes buttonPulse': {
      '0%, 100%': { 
        boxShadow: '0 0 20px rgba(0, 255, 65, 0.8), inset 0 0 10px rgba(0, 255, 65, 0.3)',
        transform: 'scale(1)',
      },
      '50%': { 
        boxShadow: '0 0 35px rgba(0, 255, 65, 1), inset 0 0 15px rgba(0, 255, 65, 0.5)',
        transform: 'scale(1.05)',
      },
    },
  },
};

// Combinaciones de animaciones comúnmente usadas
export const animationCombos = {
  flickerFadeIn: 'fadeIn 1s ease-in, flicker 0.15s infinite alternate',
  flickerSlideIn: 'flicker 0.15s infinite alternate, slideIn 0.8s ease-out',
  flickerTypeIn: 'flicker 0.15s infinite alternate, typeIn 1.5s ease-out 0.6s backwards',
};
