import { useColorScheme } from 'react-native';

// Draft palette: warm paper neutrals plus one ink-blue accent, kept for spoken commands.
// Every text pair here meets WCAG AA (4.5:1) on its background.
const light = {
  background: '#F7F6F2',
  text: '#1B1B19',
  muted: '#5B5A55',
  border: '#DEDCD5',
  accent: '#1D5B8A',
};

const dark: typeof light = {
  background: '#141413',
  text: '#ECEBE6',
  muted: '#A3A29B',
  border: '#2E2D2A',
  accent: '#8DC0E6',
};

export type Palette = typeof light;

export function usePalette(): Palette {
  return useColorScheme() === 'dark' ? dark : light;
}

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 } as const;
