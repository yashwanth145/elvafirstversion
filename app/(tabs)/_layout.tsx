import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { AdminSessionProvider } from './AdminSessionContext';

export default function TabLayout() {
    const colorScheme = useColorScheme();

    return (
        <AdminSessionProvider>
            <Tabs
                screenOptions={{
                    tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
                    headerShown: false,
                    tabBarButton: HapticTab,
                    tabBarStyle: Platform.select({
                        ios: {
                            position: 'absolute',
                        },
                        default: {},
                    }),
                }}
            >
                <Tabs.Screen name="Admindashboard" options={{ title: 'Admin Dashboard' }} />
                <Tabs.Screen name="Adminlogin" options={{ title: 'Admin Login' }} />
                {/* Add other tabs as needed */}
            </Tabs>
        </AdminSessionProvider>
    );
}