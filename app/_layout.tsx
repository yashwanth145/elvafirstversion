import { useColorScheme } from '@/hooks/useColorScheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import 'react-native-reanimated';

// Define the type for the navigation stack
export type RootStackParamList = {
    '(tabs)': undefined;
    'memberlogin': undefined;
    'MemberDetails': undefined;
    '+not-found': undefined;
};

export function RootLayout() {
    const colorScheme = useColorScheme();

    const [loaded, error] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });

    if (!loaded && !error) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#0000FF" />
            </View>
        );
    }

    if (error) {
        console.error('Font loading error:', error);
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="red" />
            </View>
        );
    }

    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="memberlogin" options={{ title: 'Member Login' }} />
                <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
            </Stack>
            <StatusBar style={colorScheme === 'light' ? 'dark' : 'light'} />
        </ThemeProvider>
    );
}

export default RootLayout;
