import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { AptivoProvider } from '@/context/aptivo-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <AptivoProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'ios_from_right',
            gestureEnabled: true,
            fullScreenGestureEnabled: true,
          }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="practice-session"
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'Practice Session',
              sheetGrabberVisible: true,
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="english-practice"
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'English Practice',
              sheetGrabberVisible: true,
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="math-grid-in"
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'Math Grid-In (SPR)',
              sheetGrabberVisible: true,
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="session-summary"
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'Session Summary',
              sheetGrabberVisible: true,
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="onboarding"
            options={{
              presentation: 'modal',
              headerShown: true,
              title: 'Study Plan',
              sheetGrabberVisible: true,
              animation: 'slide_from_bottom',
            }}
          />
        </Stack>
      </ThemeProvider>
    </AptivoProvider>
  );
}
