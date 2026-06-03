import { useEffect, useState } from "react";
import { Flashcard } from "@/types/Flashcard";
import { fetchFlashcards } from "@/services/githubApi";
import {
    getFlashcards,
    getLastSync,
    saveFlashcards,
    archiveFlashcard,
    deleteFlashcard,
    getArchivedFlashcards,
} from "@/storage/storage";

export const useFlashcards = () => {
    const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
    const [lastSync, setLastSync] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const syncFlashcards = async () => {
        try {
            const remoteCards = await fetchFlashcards();
            const archivedCards = await getArchivedFlashcards();

            const archivedIds = new Set(
                archivedCards.map((card) => card.id)
            );

            const activeCards = remoteCards.filter(
                (card) => !archivedIds.has(card.id)
            );

            await saveFlashcards(activeCards);

            setFlashcards(activeCards);
        } catch (error) {
            console.log(error);
        }
    };

    const loadFlashcards = async () => {
        const savedCards = await getFlashcards();

        setFlashcards(savedCards);
    };

    const loadLocalData = async () => {
        const cards = await getFlashcards();
        const sync = await getLastSync();

        const archivedCards = await getArchivedFlashcards();

        const archivedIds = new Set(
            archivedCards.map((card) => card.id)
        );

        const filteredCards = cards.filter(
            (card) => !archivedIds.has(card.id)
        );

        setFlashcards(filteredCards);
        setLastSync(sync);
    };

    const handleDelete = async (id: number) => {
        const updated = await deleteFlashcard(id);

        setFlashcards(updated);
    };

    const handleArchive = async (card: Flashcard) => {
        await archiveFlashcard(card);

        const updated = flashcards.filter(
            (item) => item.id !== card.id
        );

        await saveFlashcards(updated);

        setFlashcards(updated);
    };

    useEffect(() => {
        const initialize = async () => {
            await loadLocalData();

            if ((await getFlashcards()).length === 0) {
                await syncFlashcards();
            }

            setLoading(false);
        };

        initialize();
    }, []);

    return {
        flashcards,
        lastSync,
        loading,
        syncFlashcards,
        loadFlashcards,
        handleDelete,
        handleArchive,
    };
};
