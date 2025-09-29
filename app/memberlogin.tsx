import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useRouter } from 'expo-router';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import auth from '../firebase.config';
import type { RootStackParamList } from './_layout';

function MemberLogin() {
    const [memberId, setMemberId] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

    const router = useRouter();
    const handleLogin = async () => {
        if (!memberId || !password) {
            Alert.alert('Error', 'Please enter both Member ID and Password');
            return;
        }
        if (!isValidEmail(memberId)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }
        setIsLoading(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, memberId, password);
            console.log('Logged in successfully:', userCredential.user);
            router.push('/MemberDetails');
        } catch (error: any) {
            let errorMessage = 'An error occurred. Please try again.';
            switch (error.code) {
                case 'auth/invalid-email':
                    errorMessage = 'Invalid email address.';
                    break;
                case 'auth/user-not-found':
                    errorMessage = 'No user found with this email.';
                    break;
                case 'auth/wrong-password':
                    errorMessage = 'Incorrect password.';
                    break;
                case 'auth/network-request-failed':
                    errorMessage = 'Network error. Please check your connection.';
                    break;
                default:
                    errorMessage = error.message || errorMessage;
            }
            Alert.alert('Login Failed', errorMessage);
            console.error('Error logging in:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleForgotPassword = async () => {
        if (!memberId) {
            Alert.alert('Error', 'Please enter your Member ID (Email)');
            return;
        }
        if (!isValidEmail(memberId)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }
        try {
            await sendPasswordResetEmail(auth, memberId);
            Alert.alert('Success', 'Password reset email sent!');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.topBar}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    accessibilityLabel="Back button"
                    accessibilityHint="Returns to the previous screen"
                >
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.header}>Member Login</Text>
                <View style={styles.placeholder} />
            </View>
            <View style={styles.content}>
                <View style={styles.logoContainer}>
                    <Image
                        source={require('../assets/images/ICTPL_image.jpg')}
                        style={styles.logo}
                        accessibilityLabel="ICTPI logo"
                    />
                </View>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your Member ID (Email)"
                    placeholderTextColor="#666"
                    value={memberId}
                    onChangeText={setMemberId}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    accessibilityLabel="Member ID input"
                    accessibilityHint="Enter your email address"
                />
                <View style={styles.passwordContainer}>
                    <TextInput
                        style={[styles.input, { flex: 1 }]}
                        placeholder="Enter a password"
                        placeholderTextColor="#666"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        accessibilityLabel="Password input"
                        accessibilityHint="Enter your password"
                    />
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.showPasswordButton}
                        accessibilityLabel="Toggle password visibility"
                        accessibilityHint={showPassword ? 'Hide password' : 'Show password'}
                    >
                        <Text style={styles.showPasswordText}>{showPassword ? 'Hide' : 'Show'}</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity
                    style={styles.forgot}
                    onPress={handleForgotPassword}
                    accessibilityLabel="Forgot password link"
                    accessibilityHint="Sends a password reset email"
                >
                    <Text style={styles.forgotText}>Forgot Password</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.loginButton, isLoading && { opacity: 0.6 }]}
                    onPress={handleLogin}
                    disabled={isLoading}
                    accessibilityLabel="Login button"
                    accessibilityHint="Logs you into your member account"
                >
                    <Text style={styles.loginText}>{isLoading ? 'Logging in...' : 'Login'}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.websiteLink}
                    onPress={() => {
                        // @ts-ignore
                        if (typeof window !== 'undefined') {
                            window.open('https://www.ictpi.in/', '_blank');
                        } else {
                            Alert.alert('Open Website', 'Visit https://www.ictpi.in/');
                        }
                    }}
                    accessibilityLabel="ICTPI official website"
                    accessibilityHint="Opens ICTPI official website"
                >
                    <Text style={styles.websiteText}>Visit ICTPI Official Website</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#000080',
        paddingTop: Platform.OS === 'ios' ? 0 : 40,
        elevation: 4,
        shadowOpacity: 0.3,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    backButton: {
        padding: 10,
    },
    backText: {
        color: '#efcfa5',
        fontSize: 18,
    },
    header: {
        flex: 1,
        textAlign: 'center',
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    placeholder: {
        width: 40,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        width: 140,
        height: 140,
        backgroundColor: '#fff',
        borderRadius: 70,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
        alignSelf: 'center',
    },
    logo: {
        width: 120,
        height: 120,
        borderRadius: 60,
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    input: {
        width: '90%',
        height: 44,
        borderColor: '#d1d5db',
        borderWidth: 1.5,
        borderRadius: 8,
        marginBottom: 14,
        paddingHorizontal: 14,
        backgroundColor: '#f7f7fa',
        fontSize: 16,
        color: '#222',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '90%',
        marginBottom: 8,
    },
    showPasswordButton: {
        padding: 10,
    },
    showPasswordText: {
        color: '#0000FF',
        fontSize: 14,
    },
    forgot: {
        alignSelf: 'flex-end',
        marginRight: '5%',
        marginBottom: 18,
    },
    forgotText: {
        color: '#0000FF',
        fontSize: 14,
    },
    loginButton: {
        backgroundColor: '#000080',
        paddingVertical: 12,
        paddingHorizontal: 48,
        borderRadius: 24,
        marginTop: 8,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        elevation: 4,
    },
    loginText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    websiteLink: {
        marginTop: 10,
        alignSelf: 'center',
    },
    websiteText: {
        color: '#0000FF',
        fontSize: 15,
        textDecorationLine: 'underline',
        fontWeight: '500',
    },
});

export default MemberLogin;