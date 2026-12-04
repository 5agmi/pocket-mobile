// app/(main)/[...slug]/_layout.tsx
import { Stack } from 'expo-router';

export default function SlugStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
    </Stack>
  );
}