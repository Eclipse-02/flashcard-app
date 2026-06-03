import React from "react";
import { Dimensions, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";

const SCREEN_WIDTH = Dimensions.get("window").width;

interface SwipeableListItemProps {
    children: React.ReactNode;
    onDelete: () => void;
    onArchive: () => void;
}

export default function SwipeableListItem({ children, onDelete, onArchive }: SwipeableListItemProps) {
    const translateX = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .onUpdate((event) => {
            translateX.value = event.translationX;
        })
        .onEnd(() => {
            const threshold = SCREEN_WIDTH * 0.7;

            if (Math.abs(translateX.value) > threshold) {
                translateX.value = withTiming(
                    translateX.value > 0
                        ? SCREEN_WIDTH
                        : -SCREEN_WIDTH,
                    { duration: 250 },
                    (finished) => {
                        if (finished) {
                            runOnJS(onDelete)();
                        }
                    }
                );

                return;
            }

            if (translateX.value > 120) {
                runOnJS(onArchive)();
            }

            translateX.value = withSpring(0);
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    const leftActionStyle = useAnimatedStyle(() => ({
        opacity: translateX.value > 20 ? 1 : 0,
    }));

    const rightActionStyle = useAnimatedStyle(() => ({
        opacity: translateX.value < -20 ? 1 : 0,
    }));

    return (
        <View className="mb-4">
            <Animated.View
                style={leftActionStyle}
                className="absolute inset-0 items-start justify-center rounded-3xl bg-green-600 px-6"
            >
                <Text className="font-bold text-white">
                    Archive
                </Text>
            </Animated.View>

            <Animated.View
                style={rightActionStyle}
                className="absolute inset-0 items-end justify-center rounded-3xl bg-red-600 px-6"
            >
                <Text className="font-bold text-white">
                    Delete
                </Text>
            </Animated.View>

            <GestureDetector gesture={panGesture}>
                <Animated.View style={animatedStyle}>
                    {children}
                </Animated.View>
            </GestureDetector>
        </View>
    );
}