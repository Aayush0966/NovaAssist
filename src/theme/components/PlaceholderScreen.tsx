import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color, size, space, type } from '../tokens';
import { BottomNav, type TabId } from './BottomNav';

const routes: Record<TabId, string> = {
  home: '/',
  tasks: '/tasks',
  notes: '/notes',
  clock: '/clock',
  insights: '/insights',
};

export function navigateToTab(router: ReturnType<typeof useRouter>, tab: TabId) {
  router.replace(routes[tab] as never);
}

export function PlaceholderScreen({ tab, title }: { tab: TabId; title: string }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const navBottom = Math.max(size.nav.bottom, insets.bottom + space.md);

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <Text accessibilityRole="header" style={[type.pageTitle, styles.title]}>
        {title}
        <Text style={{ color: color.ember }}>.</Text>
      </Text>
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
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: color.paper },
  title: { color: color.ink },
});
