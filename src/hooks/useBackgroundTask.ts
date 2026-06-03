import { useEffect } from "react";
import { registerBackgroundTask } from "@/services/backgroundTask";

export const useBackgroundTask = () => {
    useEffect(() => {
        registerBackgroundTask();
    }, []);
};