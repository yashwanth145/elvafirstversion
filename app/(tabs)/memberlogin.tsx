import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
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
import auth from '../../firebase.config';
import type { RootStackParamList } from '../_layout';

export default function MemberLogin(){
    const [memberId, setMemberId] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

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
            navigation.navigate('MemberDetails');
        } catch (error: any) {
            let errorMessage = 'An error occusrred. Please try again.';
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
                <Image
                    source={require('../../assets/images/ICTPL_image.jpg')}
                    style={styles.logo}
                    accessibilityLabel="Company logo"
                />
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
            </View>
        </SafeAreaView>
    );
};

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
    logo: {
        width: 100,
        height: 100,
        marginBottom: 20,
        resizeMode: 'contain',
    },
    input: {
        width: '80%',
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor: '#f7ddba',
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '80%',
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
        marginRight: '10%',
        marginBottom: 20,
    },
    forgotText: {
        color: '#0000FF',
        fontSize: 14,
    },
    loginButton: {
        backgroundColor: '#000080',
        paddingVertical: 10,
        paddingHorizontal: 40,
        borderRadius: 20,
    },
    loginText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

