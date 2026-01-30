import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { getItemDetail } from '../services/api';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function DetailScreen({ route }) {
    const { id } = route.params;
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setLoading(true);
                const response = await getItemDetail(id);
                setItem(response.data);
            } catch (err) {
                setError('Failed to load task details');
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();
    }, [id]);

    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={error} />;
    if (!item) return <ErrorMessage message="Task not found" />;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>

                <View style={styles.metaRow}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.status || 'Pending'}</Text>
                    </View>
                    <Text style={styles.date}>{item.created_at || 'Recently'}</Text>
                </View>

                <View style={styles.divider} />

                <Text style={styles.sectionHeader}>Description</Text>
                <Text style={styles.description}>{item.description}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 16,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    badge: {
        backgroundColor: '#e3f2fd',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    badgeText: {
        color: '#1976d2',
        fontWeight: '600',
        fontSize: 14,
    },
    date: {
        color: '#888',
        fontSize: 14,
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f0',
        marginBottom: 24,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '600',
        color: '#444',
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        lineHeight: 26,
        color: '#333',
    },
});
