import { ActivityIndicator, FlatList, Pressable, RefreshControl, Text, View } from 'react-native'
import { BottomSheetModal } from '@gorhom/bottom-sheet'
import { useCallback, useRef } from "react";
import { useMedia } from '@/hooks';
import { Directory, FilterBottomSheet, Image, Video } from '@/components/ui';
import { RenderItemInterface } from '@/types/core';
import { Ionicons } from '@expo/vector-icons';

const typeOptions = [
  { id: 0, title: "Name", value: "name" },
  { id: 1, title: "Date", value: "date" },
  { id: 2, title: "Size", value: "size" },
] as const

export default function HomeScreen() {
  const { data, filter, loading, filterLoading, isError, error, isRefreshing, updateFilter, refresh, loadMore } = useMedia()

  const filterSheetRef = useRef<BottomSheetModal>(null);
  const handleFilterPress = useCallback(() => filterSheetRef.current?.present(), [])

  // Render item function
  const renderItem: RenderItemInterface = ({ item }) => {
    if (item.type === 'directory') return <Directory details={item} />;
    if (item.type.startsWith('image/')) return <Image details={item} />;
    if (item.type.startsWith('video/')) return <Video details={item} />;
    return null;
  };

  return (
    <FilterBottomSheet ref={filterSheetRef} filter={filter} updateFilter={updateFilter} loading={filterLoading}>
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListHeaderComponent={
          <View className="mb-3 flex-row w-full px-4 gap-3">
            {/* Filter Icon Button */}
            <Pressable
              onPress={handleFilterPress}
              className="bg-[#1F1F1F] rounded-md items-center px-4 py-2 active:opacity-80"
            >
              <Ionicons name="funnel" size={20} color="#fff" />
            </Pressable>

            {/* Full-Width Filter Buttons */}
            {filter &&
              typeOptions.map(item => {
                const isSelected = item.value === filter.type

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => updateFilter(prev => ({ ...prev, type: item.value }))}
                    className={`rounded-md items-center px-6 py-2 active:opacity-80 ${isSelected ? "bg-white" : "bg-[#1F1F1F]"
                      }`}
                  >
                    <Text className={isSelected ? "text-black font-semibold" : "text-white  font-medium"}>
                      {item.title}
                    </Text>
                  </Pressable>
                )
              })}
          </View>
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.2}
        refreshControl={< RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
        ListFooterComponent={
          loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : isError ? (
            <View>
              <Text className='text-white text-center text-lg font-semibold'>{error}</Text>
              <Text className='text-white text-center text-lg font-semibold'>Pull to Refresh</Text>
            </View>
          ) : null
        }
      />
    </FilterBottomSheet>
  );
}