import { Flashcard } from "@/types/Flashcard";
import { GITHUB_FLASHCARD_URL } from "@/constants/config";

export const fetchFlashcards = async (): Promise<Flashcard[]> => {
    const response = await fetch(GITHUB_FLASHCARD_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch flashcards");
    }

    return response.json();
};