import { useEffect, useRef } from "react";
import { Animated, Pressable, Text } from "react-native";

interface AnimatedCardProps {
    term: string;
    definition: string;
    delay?: number;
}

export default function AnimatedCard({ term, definition, delay = 0 }: AnimatedCardProps) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(50)).current;
    const scale = useRef(new Animated.Value(1)).current;
    const rotate = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: 500,
                delay,
                useNativeDriver: true,
            }),

            Animated.timing(translateY, {
                toValue: 0,
                duration: 500,
                delay,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const handlePress = () => {
        Animated.sequence([
            Animated.timing(scale, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),

            Animated.timing(scale, {
                toValue: 1.05,
                duration: 100,
                useNativeDriver: true,
            }),

            Animated.timing(scale, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const handleLongPress = () => {
        rotate.setValue(0);

        Animated.timing(rotate, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();
    };

    const rotateInterpolate = rotate.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "360deg"],
    });

    return (
        <Pressable
            onPress={handlePress}
            onLongPress={handleLongPress}
        >
            <Animated.View
                style={{
                    opacity,
                    transform: [
                        { translateY },
                        { scale },
                        { rotate: rotateInterpolate },
                    ],
                }}
                className="rounded-3xl border border-slate-700 bg-slate-900 p-5"
            >
                <Text className="text-xl font-bold text-slate-100">
                    {term}
                </Text>

                <Text className="mt-2 text-slate-400">
                    {definition}
                </Text>
            </Animated.View>
        </Pressable>
    );
}