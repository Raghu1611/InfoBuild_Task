import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getItems } from '../services/api';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import ItemCard from '../components/ItemCard';

export default function ListScreen({ navigation }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchItems = useCallback(async () => {
        try {
            setError(null);
            const response = await getItems();
            setItems(response.data);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch tasks. Please try again.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchItems();

        // Refresh when coming back from Create screen
        const unsubscribe = navigation.addListener('focus', () => {
            // We could optimize this to only refresh if dirty, but for this scale it's fine
            // To avoid double loading on first mount, we could check a ref
            fetchItems();
        });
        return unsubscribe;
    }, [navigation, fetchItems]);

    if (loading && items.length === 0) return <Loader />;

    if (error && items.length === 0) {
        return <ErrorMessage message={error} onRetry={() => { setLoading(true); fetchItems(); }} />;
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            <FlatList
                data={items}
                renderItem={({ item }) => (
                    <ItemCard
                        item={item}
                        onPress={() => navigation.navigate('Detail', { id: item.id, title: item.title })}
                    />
                )}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.list}
                refreshing={loading}
                onRefresh={() => { setLoading(true); fetchItems(); }}
            />
            <View style={styles.fabContainer}>
                <Button title="Add New Task" onPress={() => navigation.navigate('Create')} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    list: {
        padding: 16,
    },
    fabContainer: {
        padding: 16,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    }
});
