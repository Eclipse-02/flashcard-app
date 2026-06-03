import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useArchivedFlashcards } from "@/hooks/useArchivedFlashcards";
import { clearArchivedFlashcards } from "@/storage/storage";
import AnimatedCard from "@/components/AnimatedCard";
import { router } from "expo-router";

export default function ArchivedScreen() {
    const { cards } = useArchivedFlashcards();

    const handleResetArchive = async () => {
        await clearArchivedFlashcards();

        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-slate-950">
            <ScrollView className="p-5">
                <View className="mb-5 flex-row items-center">
                    <Pressable
                        onPress={() => router.back()}
                        className="rounded px-3 py-1"
                    >
                        <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
                    </Pressable>

                    <Text className="text-3xl font-bold text-slate-100">
                        Archived Cards
                    </Text>
                </View>

                {cards.length === 0 && (
                    <View className="my-20 items-center">
                        <Text className="text-lg font-semibold text-slate-100">
                            No Flashcards Archived Yet
                        </Text>

                        <Text className="mt-2 text-slate-400">
                            Add some flashcards on the home screen
                        </Text>
                    </View>
                )}

                {cards.map((card, index) => (
                    <View className="mb-4" key={card.id}>
                        <AnimatedCard
                            key={card.id}
                            term={card.term}
                            definition={card.definition}
                            delay={index * 100}
                        />
                    </View>
                ))}

                <Pressable
                    onPress={handleResetArchive}
                    className="mb-4 rounded-xl bg-red-600 py-3"
                >
                    <Text className="text-center font-semibold text-white">
                        Reset Archive
                    </Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}

