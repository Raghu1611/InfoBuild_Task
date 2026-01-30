import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import CreateScreen from '../screens/CreateScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator
            initialRouteName="List"
            screenOptions={{
                headerStyle: { backgroundColor: '#fff' },
                headerTintColor: '#000',
                headerTitleStyle: { fontWeight: '600' },
                headerBackTitleVisible: false,
            }}
        >
            <Stack.Screen
                name="List"
                component={ListScreen}
                options={{ title: 'My Tasks' }}
            />
            <Stack.Screen
                name="Detail"
                component={DetailScreen}
                options={{ title: 'Task Details' }}
            />
            <Stack.Screen
                name="Create"
                component={CreateScreen}
                options={{ title: 'New Task' }}
            />
        </Stack.Navigator>
    );
}
