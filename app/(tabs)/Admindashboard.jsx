import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Button, StyleSheet, Text, View } from 'react-native';
import { useAdminSession } from './AdminSessionContext';

export default function AdminDashboard() {
  const { isAdmin, setIsAdmin, loading } = useAdminSession();
  const router = useRouter();
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000FF" />
      </View>
    );
  }
  if (!isAdmin) {
    setTimeout(() => {
      Alert.alert('Access Denied', 'You must log in as admin.');
      router.replace('/(tabs)/Adminlogin');
    }, 100);
    return null;
  }

  const handleLogout = () => {
    setIsAdmin(false);
    router.push('/(tabs)/Adminlogin');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Admin</Text>
      <Button title="View Student Info" onPress={() => Alert.alert('View', 'Display all students')} />
      <Button title="Add User" onPress={() => Alert.alert('Add', 'Navigate to add user screen')} />
      <Button title="Delete User" onPress={() => Alert.alert('Delete', 'Navigate to delete user screen')} />
      <Button title="Logout" onPress={handleLogout} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: 20, padding: 20 },
  title: { fontSize: 26, marginBottom: 20, textAlign: 'center' }
});
