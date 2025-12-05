import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// IMPORT FROM THE APP FOLDER
import DraggableCard from './app/DraggableCard';

export default function App() {
    // --- JS THREAD STATE ---
    const [cards, setCards] = useState([
        { id: 1, color: '#EF5350' }, // Red
        { id: 2, color: '#42A5F5' }, // Blue
        { id: 3, color: '#66BB6A' }, // Green
        { id: 4, color: '#FFCA28' }, // Yellow
        { id: 5, color: '#AB47BC' }, // Purple
    ]);

    const handleDismiss = (idToRemove) => {
        setCards((prev) => prev.filter(card => card.id !== idToRemove));
    };

    return (
        <GestureHandlerRootView style={styles.container}>
            <View style={styles.contentContainer}>
                <Text style={styles.title}>Lab 14: Gestures</Text>

                {/* Render Cards */}
                {cards.map((item, index) => (
                    <DraggableCard
                        key={item.id}
                        item={item}
                        index={index}
                        onDismiss={handleDismiss}
                    />
                ))}

                {cards.length === 0 && (
                    <Text style={styles.emptyText}>All cards dismissed!</Text>
                )}
            </View>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAFAFA',
    },
    contentContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        position: 'absolute',
        top: 60,
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    emptyText: {
        fontSize: 18,
        color: '#888',
    }
});