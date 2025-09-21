import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#8B4513', // Saddle Brown
    secondary: '#D4AF37', // Gold
    tertiary: '#CD853F', // Peru
    surface: '#FFFFFF',
    background: '#FFF8DC', // Cornsilk
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onSurface: '#2C1810',
    onBackground: '#2C1810',
  },
};

export const colors = {
  primary: '#8B4513',
  secondary: '#D4AF37', 
  accent: '#CD853F',
  background: '#FFF8DC',
  surface: '#FFFFFF',
  text: '#2C1810',
  lightText: '#8B7765',
  border: '#E8E8E8',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
};
