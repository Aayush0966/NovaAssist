import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { fontFiles } from '@/theme/tokens';

export default function RootLayout() {
  const [loaded, error] = useFonts(fontFiles);
  // On a font error, render anyway with system fallbacks rather than a blank app.
  if (!loaded && !error) return null;

  return (
    <>
      <Stack screenOptions={{ headerTitle: 'NovaAssist' }} />
      <StatusBar style="auto" />
    </>
  );
}
