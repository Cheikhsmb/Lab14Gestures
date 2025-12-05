import React from 'react';
import { StyleSheet, Text, Dimensions } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    runOnJS,
    interpolate
} from 'react-native-reanimated';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface CardItem {
    id: number;
    color: string;
}

interface DraggableCardProps {
    item: CardItem;
    index: number;
    onDismiss: (id: number) => void;
}

export default function DraggableCard({ item, index, onDismiss }: DraggableCardProps) {
    // --- UI THREAD LOGIC ---
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const pan = Gesture.Pan()
        .onChange((event) => {
            translateX.value = event.translationX;
            translateY.value = event.translationY;
        })
        .onFinalize(() => {
            // Dismiss Threshold: 30% of screen width
            const shouldDismiss = Math.abs(translateX.value) > SCREEN_WIDTH * 0.3;

            if (shouldDismiss) {
                const direction = Math.sign(translateX.value); // Left (-1) or Right (1)

                // Animate off screen
                translateX.value = withTiming(direction * SCREEN_WIDTH * 1.5, {}, (finished) => {
                    if (finished) {
                        // Call the JS Thread to delete data
                        runOnJS(onDismiss)(item.id);
                    }
                });
            } else {
                // Reset to center
                translateX.value = withSpring(0);
                translateY.value = withSpring(0);
            }
        });

    const doubleTap = Gesture.Tap()
        .numberOfTaps(2)
        .onStart(() => {
            translateX.value = withSpring(0);
            translateY.value = withSpring(0);
        });

    const gestures = Gesture.Race(doubleTap, pan);

    const rStyle = useAnimatedStyle(() => {
        const rotate = interpolate(
            translateX.value,
            [-200, 200],
            [-15, 15]
        );

        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value },
                { rotate: `${rotate}deg` },
            ],
            zIndex: 100 - index, // Ensure visual stacking order
        };
    });

    return (
        <GestureDetector gesture={gestures}>
            <Animated.View style={[styles.card, rStyle, { backgroundColor: item.color }]}>
                <Text style={styles.text}>Card {item.id}</Text>
            </Animated.View>
        </GestureDetector>
    );
}

const styles = StyleSheet.create({
    card: {
        width: 300,
        height: 400,
        borderRadius: 20,
        position: 'absolute', // Crucial for stacking
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOpacity: 0.2,
        elevation: 5,
    },
    text: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
    }
});