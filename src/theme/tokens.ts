import type { TextStyle } from 'react-native';

// First Light. Kit roles come from first-light.json / First-Light.md; the surface roles
// (paper, surface, line, bar, deep) come from the Figma Make prototype, which the kit does not cover.
export const color = {
  forest: '#103B38',
  ink: '#133E37',
  ivory: '#FFF6DD',
  ember: '#DB552C',
  mic: '#FFAC78',
  activeTab: '#FFB484',
  inactiveTab: '#C3D6CE',
  metadata: '#B5CFC1',
  outline: '#68837A',
  // First-Light.md value; the Make prototype uses #526C63. The md wins.
  prompt: '#44625A',

  paper: '#FBF7ED',
  surface: '#F5F1E4',
  surface2: '#EFEDE0',
  line: '#DCDDD0',
  track: '#E4E4D8',
  bar: '#347461',
  deep: '#092C29',
  edge: '#759585',
  scrim: 'rgba(5,25,23,0.35)',
} as const;

// Colour dot for each task list.
export const listColor = {
  FYP: color.ember,
  Design: '#A67C45',
  Personal: color.bar,
  Study: '#4F7FA3',
} as const;
export type ListName = keyof typeof listColor;

// Static cuts of the kit's variable TTFs (Android ignores the wght axis), loaded in src/app/_layout.tsx.
export const font = {
  serif: 'Newsreader-Regular', // wght 465
  serifMedium: 'Newsreader-Medium', // wght 490
  sans: 'Figtree-Medium', // wght 500
  sansSemiBold: 'Figtree-SemiBold', // wght 600
  sansBold: 'Figtree-Bold', // wght 700
} as const;

export const fontFiles = {
  [font.serif]: require('../../assets/fonts/Newsreader-Regular.ttf'),
  [font.serifMedium]: require('../../assets/fonts/Newsreader-Medium.ttf'),
  [font.sans]: require('../../assets/fonts/Figtree-Medium.ttf'),
  [font.sansSemiBold]: require('../../assets/fonts/Figtree-SemiBold.ttf'),
  [font.sansBold]: require('../../assets/fonts/Figtree-Bold.ttf'),
};

export const type = {
  pageTitle: { fontFamily: font.serif, fontSize: 48, lineHeight: 56, letterSpacing: -1.82 },
  sectionTitle: { fontFamily: font.serifMedium, fontSize: 28, lineHeight: 34, letterSpacing: -1.06 },
  emptyTitle: { fontFamily: font.serifMedium, fontSize: 26, lineHeight: 32 },
  subtitle: { fontFamily: font.sans, fontSize: 14.5, lineHeight: 20, letterSpacing: -0.16 },
  dayNumber: { fontFamily: font.sansSemiBold, fontSize: 22, lineHeight: 28 },
  label: { fontFamily: font.sansSemiBold, fontSize: 14, lineHeight: 18 },
  rowTitle: { fontFamily: font.sansSemiBold, fontSize: 18, lineHeight: 24, letterSpacing: -0.35 },
  meta: { fontFamily: font.sans, fontSize: 15, lineHeight: 20 },
  body: { fontFamily: font.sans, fontSize: 15, lineHeight: 22 },
  count: { fontFamily: font.sans, fontSize: 16, lineHeight: 22 },
  disclosure: { fontFamily: font.sans, fontSize: 18, lineHeight: 24 },
  button: { fontFamily: font.sansSemiBold, fontSize: 18, lineHeight: 24 },
  navLabel: { fontFamily: font.sansBold, fontSize: 15.4, lineHeight: 20, letterSpacing: -0.35 },
} satisfies Record<string, TextStyle>;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { md: 20, pill: 999 } as const;

export const size = {
  touch: 48, // minimum Android target
  icon: 24,
  navIcon: 22,
  pageMargin: 24,
  headerArtHeight: 168, // 1170 × 504 art at 390 dp
  footerArtHeight: 234, // 1170 × 702 art at 390 dp
  nav: { height: 66, inset: 20, bottom: 40, activeWidth: 110, pillHeight: 50 },
  fab: { width: 152, height: 53, bottom: 118 },
  day: { width: 44, height: 71, dot: 6 },
  check: 28,
  rowMinHeight: 69,
  skeletonHeight: 72,
  progressHeight: 6,
} as const;

export const elevation = {
  card: { shadowColor: color.forest, shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  nav: { shadowColor: '#051917', shadowOpacity: 0.35, shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 10 },
  fab: { shadowColor: color.forest, shadowOpacity: 0.18, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
} as const;

export const motion = { press: 0.97, shimmerMs: 700 } as const;
