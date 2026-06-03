import * as BackgroundTask from "expo-background-task";
import * as TaskManager from "expo-task-manager";
import { fetchFlashcards } from "./githubApi";
import { saveFlashcards, saveLastSync } from "@/storage/storage";

const TASK_NAME = "flashcard-sync-task";

TaskManager.defineTask(TASK_NAME, async () => {
    try {
        console.log("Running background sync...");

        const flashcards = await fetchFlashcards();

        await saveFlashcards(flashcards);
        await saveLastSync();

        return BackgroundTask.BackgroundTaskResult.Success;
    } catch (error) {
        console.error(error);

        return BackgroundTask.BackgroundTaskResult.Failed;
    }
});

export const registerBackgroundTask = async () => {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(
        TASK_NAME
    );

    if (isRegistered) {
        return;
    }

    await BackgroundTask.registerTaskAsync(
        TASK_NAME,
        {
            minimumInterval: 15 * 60,
        }
    );
};

export const unregisterBackgroundTask = async () => {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(
        TASK_NAME
    );

    if (!isRegistered) {
        return;
    }

    await BackgroundTask.unregisterTaskAsync(
        TASK_NAME
    );
};