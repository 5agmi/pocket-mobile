import { Divider } from "@/components/ui";
import { useHistoryStorage } from "@/hooks";
import { useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function Welcome() {
  const [url, setUrl] = useState('')
  const router = useRouter()

  const { history, loading, makeEntry, dropEntry } = useHistoryStorage()

  // function used to insert new entry to history when doesn't exists
  const handleInsert = () => {
    if (!url.trim()) return
    
    makeEntry(url)
    setUrl('')
    router.push('(home)')
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-white">Loading history...</Text>
      </View>
    )
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <View className="flex-1 justify-center items-center px-6">
        <View className="w-full max-w-md">
          <Text className="text-white text-5xl font-extrabold text-center mb-10">
            Welcome
          </Text>

          <Text className="text-white text-base mb-3">
            Enter Pocket Server IP Address:
          </Text>

          <View className="flex-row items-center gap-2">
            {/* Input Field Container */}
            <View className="flex-1 h-16 flex-row items-center bg-white/10 border border-white/20 rounded-lg px-2">
              <TextInput
                className="flex-1 text-white text-base"
                placeholder="example: http://192.168.0.1:3000"
                placeholderTextColor="#A0A0A0"
                value={url}
                onChangeText={setUrl}
                onSubmitEditing={handleInsert}
                returnKeyType="done"
              />
              <TouchableOpacity
                onPress={handleInsert}
                className="ml-2 p-1.5 rounded-md active:opacity-75"
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="arrow-forward-outline" size={22} color="white" />
              </TouchableOpacity>
            </View>

            {/* Scan Button */}
            <Pressable
              onPress={() => router.push('/scanner')}
              className="h-16 w-16 items-center justify-center rounded-lg bg-white/10 border border-white/20 active:opacity-75"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="scan" size={26} color="white" />
            </Pressable>
          </View>


        </View>

        <Divider />

        <View className="w-full max-w-md">
          {Object.keys(history).length === 0 ? (
            <Text className="text-white/60 text-center text-sm italic">
              No history found.
            </Text>
          ) : (
            <View className="gap-2">
              <Text className='text-gray-500 text-lg font-semibold mb-4'>Past Connections</Text>
              {Object.keys(history).map((item) => (
                <Pressable
                  key={item}
                  onPress={handleInsert}
                  className="flex-row items-center justify-between bg-white/30 p-4 rounded-md"
                >
                  <Text className="text-white text-xl">{item}</Text>

                  {/* Prevent press propagation to parent */}
                  <Pressable
                    onPress={(e) => {
                      e.stopPropagation();
                      dropEntry(item);
                    }}
                  >
                    <Ionicons name="close" size={24} color="#fff" />
                  </Pressable>
                </Pressable>

              ))}
            </View>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}