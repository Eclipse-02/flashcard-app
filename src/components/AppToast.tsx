import Animated, { FadeInDown, FadeOutUp } from "react-native-reanimated";
import { Text } from "react-native";

interface AppToastProps {
    message: string;
}

export default function AppToast({ message }: AppToastProps) {
    return (
        <Animated.View
            entering={FadeInDown}
            exiting={FadeOutUp}
            className="absolute bottom-8 self-center rounded-xl border border-slate-700 bg-slate-900 px-5 py-3"
        >
            <Text className="font-semibold text-white">
                {message}
            </Text>
        </Animated.View>
    );
}