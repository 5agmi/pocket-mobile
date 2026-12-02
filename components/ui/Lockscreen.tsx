import { ReactNode, useCallback, useEffect, useRef, useState } from "react"
// import { AppState } from "react-native"
import { BlurView } from 'expo-blur';
import { AppState, Modal, View, Text, Button, StyleSheet, AppStateStatus } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';

interface PrivacyAndLockGuardProps {
    children: React.ReactNode;
    lockOnStart: boolean;
}

export default function Lockscreen({ children, lockOnStart }: PrivacyAndLockGuardProps) {
    const [isObscured, setIsObscured] = useState(lockOnStart)
    const [isLocked, setIsLocked] = useState(lockOnStart)

    const isPromptingRef = useRef(false)
    const hasPromptedOnStartRef = useRef(false)
    const appStateRef = useRef<AppStateStatus>(AppState.currentState)

    const unlock = useCallback(async () => {
        if (isPromptingRef.current) return;
        isPromptingRef.current = true;
        try {
            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: 'Unlock app',
                disableDeviceFallback: false, // Allows PIN/passcode fallback if biometrics fail
            })
            if (result.success) {
                setIsLocked(false)
                setIsObscured(false)
            }
        } finally {
            // Small delay prevents iOS's trailing 'active' event from re-triggering
            setTimeout(() => {
                isPromptingRef.current = false;
            }, 300);
        }
    }, [])

    // Run once on cold start when lockOnStart is enabled
    useEffect(() => {
        if (lockOnStart && !hasPromptedOnStartRef.current) {
            hasPromptedOnStartRef.current = true;
            setIsObscured(true);
            setIsLocked(true);
            unlock();
        }
    }, [lockOnStart, unlock]);

    // Handle background / foreground transitions after startup
    useEffect(() => {
        const sub = AppState.addEventListener('change', (nextState) => {
            const prevState = appStateRef.current;
            appStateRef.current = nextState;

            // Ignore state transitions caused by the native biometric sheet itself
            if (isPromptingRef.current) return;

            if (nextState === 'inactive') {
                // User opened App Switcher / Control Center: hide UI, don't lock yet
                setIsObscured(true);
            } else if (nextState === 'background') {
                // User actually left the app: hide UI AND require authentication
                setIsObscured(true);
                setIsLocked(true);
            } else if (nextState === 'active') {
                // Returned from 'inactive' without ever going to 'background' (e.g., dismissed Control Center)
                if (!isLocked) {
                    setIsObscured(false);
                } else if (prevState === 'background') {
                    // Returned from background while locked: prompt automatically
                    unlock();
                }
            }
        });
        return () => sub.remove()
    }, [isLocked, unlock])

    // useEffect(() => { }, [])
    return (
    <View style={styles.root}>
      {children}

      {(isObscured || isLocked) && (
        <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill}>
          <View style={styles.overlayContent}>
            {isLocked && (
              <>
                <Text style={styles.title}>App Locked</Text>
                <Button title="Unlock" onPress={unlock} />
              </>
            )}
          </View>
        </BlurView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  overlayContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
});