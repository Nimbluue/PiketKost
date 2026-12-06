import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { Colours } from '../constants/colours';
import { TugasProvider } from '../data/tugas-context';

SplashScreen.preventAutoHideAsync();

// Tema selalu krem, tidak ikut mode gelap HP
const TEMA_PIKET = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: Colours.background },
};

export default function TabLayout() {
  const [fontSiap] = useFonts({
    'Fredoka-Light': require('../../assets/fonts/Fredoka-Light.ttf'),
    'Fredoka-Medium': require('../../assets/fonts/Fredoka-Medium.ttf'),
    'Fredoka-SemiBold': require('../../assets/fonts/Fredoka-SemiBold.ttf'),
  });

  if (!fontSiap) return null;

  return (
    <ThemeProvider value={TEMA_PIKET}>
      <TugasProvider>
        <AnimatedSplashOverlay />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'none',
            contentStyle: { backgroundColor: Colours.background },
          }}
        />
      </TugasProvider>
    </ThemeProvider>
  );
}