import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { Flashcard } from "@/types/Flashcard";
import { getArchivedFlashcards } from "@/storage/storage";

export const useArchivedFlashcards = () => {
    const [cards, setCards] = useState<Flashcard[]>([]);

    const loadCards = async () => {
        const data = await getArchivedFlashcards();
        setCards(data);
    };

    useFocusEffect(
        useCallback(() => {
            loadCards();
        }, [])
    );

    return {
        cards,
        loadCards,
    };
};