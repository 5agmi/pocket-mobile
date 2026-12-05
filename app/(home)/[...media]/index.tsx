import { Text, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { useMedia } from '@/hooks';

const typeOptions = [
  { id: 0, title: "Name", value: "name" },
  { id: 1, title: "Date", value: "date" },
  { id: 2, title: "Size", value: "size" },
] as const

export default function HomeScreen() {
  // const { media } = useLocalSearchParams<{ media?: string[] }>();
  // const segments = media ?? [];

  useMedia()

  return (
    <View>
      {/* <Text className='text-white font-bold text-xl'>Segments: {segments.join('/')}</Text> */}
    </View>
  );
}