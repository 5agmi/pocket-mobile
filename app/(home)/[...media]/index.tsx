import { Text, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router'

export default function mediaIndexScreen() {
  const { media } = useLocalSearchParams<{ media?: string[] }>();
  const segments = media ?? [];

  return (
    <View>
      <Text className='text-white font-bold text-xl'>Segments: {segments.join('/')}</Text>
    </View>
  );
}