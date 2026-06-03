import AsyncStorage from "@react-native-async-storage/async-storage";
import { Flashcard } from "@/types/Flashcard";

const FLASHCARD_KEY = "flashcards";
const LAST_SYNC_KEY = "last_sync";
const ARCHIVED_KEY = "archived_flashcards";

export const saveFlashcards = async (flashcards: Flashcard[]) => {
    await AsyncStorage.setItem(
        FLASHCARD_KEY,
        JSON.stringify(flashcards)
    );
};

export const getFlashcards = async (): Promise<Flashcard[]> => {
    const data = await AsyncStorage.getItem(FLASHCARD_KEY);

    return data ? JSON.parse(data) : [];
};

export const saveLastSync = async () => {
    await AsyncStorage.setItem(
        LAST_SYNC_KEY,
        new Date().toISOString()
    );
};

export const getLastSync = async () => {
    return AsyncStorage.getItem(LAST_SYNC_KEY);
};

export const getArchivedFlashcards = async (): Promise<Flashcard[]> => {
    const data = await AsyncStorage.getItem(ARCHIVED_KEY);
    return data ? JSON.parse(data) : [];
};

export const archiveFlashcard = async (card: Flashcard) => {
    const archived = await getArchivedFlashcards();

    const exists = archived.some(
        (item) => item.id === card.id
    );

    if (!exists) {
        archived.push(card);
    }

    await AsyncStorage.setItem(
        ARCHIVED_KEY,
        JSON.stringify(archived)
    );
};

export const deleteFlashcard = async (id: number) => {
    const cards = await getFlashcards();

    const updated = cards.filter(
        (card) => card.id !== id
    );

    await saveFlashcards(updated);

    return updated;
};

export const clearArchivedFlashcards = async () => {
    await AsyncStorage.removeItem(ARCHIVED_KEY);
};