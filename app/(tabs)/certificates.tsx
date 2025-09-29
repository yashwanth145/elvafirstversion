import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { get, getDatabase, ref } from 'firebase/database';
import React, { useEffect, useState } from 'react';
import { Alert, Button, View } from 'react-native';
import auth from '../../firebase.config';

export default function MemberDetails() {
  const [category, setCategory] = useState('');

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const userId = auth.currentUser?.uid;
        if (!userId) return;

        const db = getDatabase();
        const categoryRef = ref(db, 'members/' + userId + '/membershipCategory'); // adjust path if needed
        const snapshot = await get(categoryRef);
        if (snapshot.exists()) {
          setCategory(snapshot.val().toLowerCase()); // to handle case-insensitive match
        } else {
          Alert.alert('Error', 'No category found for this user.');
        }
      } catch (error) {
        console.error('Error fetching category:', error);
        Alert.alert('Error', 'Could not fetch user category.');
      }
    };

    fetchCategory();
  }, []);

  const handleDownloadByCategory = async () => {
    try {
      let certificateAsset;

      if (category === 'fellowship') {
        certificateAsset = require('../../assets/mycertificate1.pdf');
      } else if (category === 'chartered accountant') {
        certificateAsset = require('../../assets/mycertificate2.pdf');
      } else {
        Alert.alert('Error', `No certificate found for category: ${category}`);
        return;
      }

      const asset = Asset.fromModule(certificateAsset);
      await asset.downloadAsync();

      const destPath = FileSystem.documentDirectory + 'certificate.pdf';

      await FileSystem.copyAsync({
        from: asset.localUri || '',
        to: destPath,
      });

      await Sharing.shareAsync(destPath);
    } catch (error) {
      console.error('Error sharing certificate:', error);
      Alert.alert('Error', 'Failed to download certificate.');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Download Certificate" onPress={handleDownloadByCategory} />
    </View>
  );
}
