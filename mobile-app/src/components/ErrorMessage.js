import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function ErrorMessage({ message, onRetry }) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{message ? `Error: ${message}` : 'Something went wrong'}</Text>
            {onRetry && (
                <View style={styles.buttonContainer}>
                    <Button title="Retry" onPress={onRetry} />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 16,
        color: 'red',
        textAlign: 'center',
        marginBottom: 20,
    },
    buttonContainer: {
        marginTop: 10,
        width: 120,
    }
});
