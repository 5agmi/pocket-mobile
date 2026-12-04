import { store } from '@/store';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { useColorScheme } from 'nativewind';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, DarkTheme, DefaultTheme, Stack } from 'expo-router';
import Lockscreen from '@/components/ui/Lockscreen';
import { useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { usePreventScreenCapture } from 'expo-screen-capture';
import '@/global.css'

// SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  // const [isConfigReady, setIsConfigReady] = useState(false);
  // const [lockOnStart, setLockOnStart] = useState(false);

  const { colorScheme } = useColorScheme();
  const isDarkTheme = colorScheme === 'dark';

  // usePreventScreenCapture();

  // useEffect(() => {
  //   let isMounted = true;

  //   async function prepareLockConfig() {
  //     try {
  //       const saved = await SecureStore.getItemAsync('biometric_lock_enabled');
  //       if (isMounted) {
  //         setLockOnStart(saved === 'true');
  //       }
  //     } catch (error) {
  //       console.warn('Failed to read biometric_lock_enabled:', error);
  //     } finally {
  //       if (isMounted) {
  //         setIsConfigReady(true);
  //       }
  //     }
  //   }

  //   prepareLockConfig();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);

  // useEffect(() => {
  //   if (isConfigReady) {
  //     SplashScreen.hideAsync().catch(() => {});
  //   }
  // }, [isConfigReady]);

  // if (!isConfigReady) {
  //   return null;
  // }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <ThemeProvider value={isDarkTheme ? DarkTheme : DefaultTheme}>
            <StatusBar style={isDarkTheme ? 'light' : 'dark'} />
            {/* <Lockscreen lockOnStart={lockOnStart}> */}
            <Stack
              screenOptions={{
                headerStyle: {
                  backgroundColor: isDarkTheme ? 'black' : 'white',
                },
                headerTintColor: isDarkTheme ? 'white' : 'black',
                contentStyle: {
                  backgroundColor: isDarkTheme ? 'black' : 'white',
                },
              }}
            >
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen
                name="scanner"
                options={{
                  title: 'Scanner',
                }}
              />
              <Stack.Screen name="(home)" options={{ headerShown: false }} />
            </Stack>
            {/* </Lockscreen> */}
          </ThemeProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </Provider>
  );
}