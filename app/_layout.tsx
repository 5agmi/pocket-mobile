import { store } from '@/store';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, DarkTheme, DefaultTheme, Stack } from 'expo-router';
import { Lockscreen } from '@/components/ui';
import '@/global.css'

export default function RootLayout() {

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