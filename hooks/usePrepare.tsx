import { useColorScheme } from 'nativewind';
import SecureStore from "expo-secure-store"
import SplashScreen from 'expo-splash-screen'
import { useEffect, useState } from 'react';

SplashScreen.preventAutoHideAsync().catch(() => { });

const [isConfigReady, setIsConfigReady] = useState(false);
const [lockOnStart, setLockOnStart] = useState(false);

const { colorScheme } = useColorScheme();
const isDarkTheme = colorScheme === 'dark';

usePreventScreenCapture();

useEffect(() => {
    let isMounted = true;

    async function prepareLockConfig() {
        try {
            const saved = await SecureStore.getItemAsync('biometric_lock_enabled');
            if (isMounted) {
                setLockOnStart(saved === 'true');
            }
        } catch (error) {
            console.warn('Failed to read biometric_lock_enabled:', error);
        } finally {
            if (isMounted) {
                setIsConfigReady(true);
            }
        }
    }

    prepareLockConfig();

    return () => {
        isMounted = false;
    };
}, []);

useEffect(() => {
    if (isConfigReady) {
        SplashScreen.hideAsync().catch(() => { });
    }
}, [isConfigReady]);

// if (!isConfigReady) {
//     return null;
// }

export default function usePrepare() {
    
}