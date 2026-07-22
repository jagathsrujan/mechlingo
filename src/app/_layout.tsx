import React, { useEffect } from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider, useRouter, useSegments, Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme, View, ActivityIndicator, StyleSheet } from 'react-native';

import { useAuthStore } from '@/stores/auth-store';
import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

function InitialLayout() {
  const { user, isLoading, initializeAuth } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = initializeAuth();
    return () => unsubscribe();
  }, [initializeAuth]);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === 'auth';
    const inOnboardingGroup = segments[0] === 'onboarding';

    if (!user) {
      // Unauthenticated users must sign in
      if (!inAuthGroup) {
        router.replace('/auth');
      }
    } else if (!user.isOnboarded) {
      // Authenticated users who haven't completed onboarding must complete onboarding
      if (!inOnboardingGroup) {
        router.replace('/onboarding');
      }
    } else {
      // Authenticated and onboarded users go to main app
      if (inAuthGroup || inOnboardingGroup) {
        router.replace('/');
      }
    }
  }, [user, isLoading, segments, router]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#E63946" />
      </View>
    );
  }

  return <Slot />;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <InitialLayout />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0F1012',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
