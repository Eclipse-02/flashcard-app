import { useCallback, useState } from "react";
import { ScrollView, Text, View, Pressable, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import { useFlashcards } from "@/hooks/useFlashcards";
import { useBackgroundTask } from "@/hooks/useBackgroundTask";
import SwipeableListItem from "@/components/SwipeableListItem";
import AnimatedCard from "@/components/AnimatedCard";
import AppToast from "@/components/AppToast";

export default function HomeScreen() {
  useBackgroundTask();

  const {
    flashcards,
    loading,
    lastSync,
    syncFlashcards,
    handleDelete,
    handleArchive,
  } = useFlashcards();

  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      syncFlashcards();
    }, [])
  );

  const onRefresh = async () => {
    try {
      setRefreshing(true);

      await syncFlashcards();
    } finally {
      setRefreshing(false);
    }
  };

  const showToast = (message: string) => {
    setToast(message);

    setTimeout(() => {
      setToast(null);
    }, 2000);
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-slate-950">
        <Text className="text-slate-100">Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-3xl font-bold text-slate-100">
              Tech Flashcards
            </Text>

            <Text className="mt-1 text-sm text-slate-400">
              Last Sync: {lastSync ?? "Belum pernah"}
            </Text>
          </View>

          <View className="rounded-full bg-blue-500 px-4 py-2">
            <Text className="font-bold text-white">
              {flashcards.length}
            </Text>
          </View>
        </View>

        {flashcards.length === 0 && (
          <View className="mt-20 items-center">
            <Text className="text-lg font-semibold text-slate-100">
              No Flashcards Available
            </Text>

            <Text className="mt-2 text-slate-400">
              Pull down to sync data again
            </Text>
          </View>
        )}

        <View className="mt-6 gap-4">
          {flashcards.map((card, index) => (
            <SwipeableListItem
              key={card.id}
              onDelete={() => {
                handleDelete(card.id);
                showToast("Flashcard deleted");
              }}
              onArchive={() => {
                handleArchive(card);
                showToast("Flashcard archived");
              }}
            >
              <AnimatedCard
                term={card.term}
                definition={card.definition}
                delay={index * 100}
              />
            </SwipeableListItem>
          ))}
        </View>

        <Pressable
          onPress={() => router.push("/archived")}
          className="mt-4 rounded-xl bg-blue-500 px-4 py-3"
        >
          <Text className="text-center font-semibold text-white">
            View Archive
          </Text>
        </Pressable>
      </ScrollView>

      {toast && (
        <AppToast message={toast} />
      )}
    </SafeAreaView>
  );
}