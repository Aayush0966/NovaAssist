import type { ReactNode } from 'react';
import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color, size, space, type } from '../tokens';
import { BottomNav } from './BottomNav';
import { Fab } from './Buttons';
import { navigateToTab } from './PlaceholderScreen';

const art = {
  tasks: { header: require('../../../assets/art/tasks-header.png'), footer: require('../../../assets/art/tasks-footer.png') },
};
const HEADER_RATIO = 1170 / 504;
const FOOTER_RATIO = 1170 / 702;
const DESIGN_STATUS_BAR = 44; // the 390 × 844 frames reserve 44 dp for the status bar

type Props = {
  tab: keyof typeof art;
  title: string;
  subtitle?: string;
  fab?: { label: string; onPress?: () => void };
  children: ReactNode;
};

/** Main-tab page: illustrated header with the ember-stop title, scrolling body and floating action. */
export function TabScreen({ tab, title, subtitle, fab, children }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // Explicit sizes: Android drew these at pixel size (1170 dp) with width '100%' + aspectRatio.
  const { width, height } = useWindowDimensions();
  const shift = Math.max(0, insets.top - DESIGN_STATUS_BAR);
  const navBottom = Math.max(size.nav.bottom, insets.bottom + space.md);
  const fabBottom = navBottom + size.nav.height + space.md;

  return (
    <View style={styles.screen}>
      {/* No bottom inset after the footer art: the hills end flush with the screen
          bottom (nav/FAB float over them), so there is no empty space to scroll
          into past the design. Overscroll is off so the black window background
          behind the app can never show. */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { minHeight: height }]}
        overScrollMode="never"
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ minHeight: width / HEADER_RATIO + shift }}>
          <Image source={art[tab].header} style={[styles.header, { width, height: width / HEADER_RATIO }]} />
          <Text accessibilityRole="header" style={[type.pageTitle, styles.title, { top: 58 + shift }]}>
            {title}
            <Text style={{ color: color.ember }}>.</Text>
          </Text>
          {subtitle && <Text style={[type.subtitle, styles.subtitle, { top: 122 + shift }]}>{subtitle}</Text>}
        </View>
        <View style={styles.body}>{children}</View>
        {/* In the flow, after the content: the hills can never cover the list, and sit at the bottom when it is short. */}
        <Image source={art[tab].footer} style={[styles.footer, { width, height: width / FOOTER_RATIO }]} />
      </ScrollView>
      {fab && <Fab label={fab.label} onPress={fab.onPress} bottom={fabBottom} />}
      <BottomNav
        active={tab}
        bottom={navBottom}
        onNavigate={{
          home: () => navigateToTab(router, 'home'),
          tasks: () => navigateToTab(router, 'tasks'),
          notes: () => navigateToTab(router, 'notes'),
          clock: () => navigateToTab(router, 'clock'),
          insights: () => navigateToTab(router, 'insights'),
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.paper },
  scroll: { flex: 1, backgroundColor: color.paper },
  content: { flexGrow: 1, backgroundColor: color.paper },
  footer: { marginTop: 'auto' },
  header: { position: 'absolute', top: 0, left: 0 },
  title: { position: 'absolute', left: size.pageMargin, color: color.ink },
  subtitle: { position: 'absolute', left: size.pageMargin, color: color.prompt },
  body: { paddingHorizontal: size.pageMargin, paddingBottom: space.xxl },
});
