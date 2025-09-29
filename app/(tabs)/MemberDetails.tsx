import { useRouter } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { get, ref, set } from 'firebase/database';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, database } from '../../firebase.config';

const { width } = Dimensions.get('window');

interface MemberData {
  name: string;
  memberId: string;
  skillIndiaId: string;
  membershipCategory: string;
  dateOfBirth: string;
  itPan: string;
  aadharNumber: string;
  voterId: string;
  fatherName: string;
  motherName: string;
  residentialAddress: string;
  state: string;
  district: string;
  pinCode: string;
  joinedOnCourse: string;
  completedOn: string;
  optedForMembershipOn: string;
}

const ProfileScreen = () => {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const slideAnim = useState(new Animated.Value(width))[0];
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [hasExistingData, setHasExistingData] = useState(false);
  const [memberData, setMemberData] = useState<MemberData>({
    name: '',
    memberId: '',
    skillIndiaId: '',
    membershipCategory: '',
    dateOfBirth: '',
    itPan: '',
    aadharNumber: '',
    voterId: '',
    fatherName: '',
    motherName: '',
    residentialAddress: '',
    state: '',
    district: '',
    pinCode: '',
    joinedOnCourse: '',
    completedOn: '',
    optedForMembershipOn: '',
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace('/memberlogin');
      } else {
        console.log('User authenticated:', user.uid);
        console.log('User email:', user.email);
        // Load existing data when user is authenticated
        loadMemberData(user.email || user.uid);
      }
    });
    return () => unsubscribe();
  }, [router]);

  const loadMemberData = async (userIdentifier: string) => {
    setDataLoading(true);
    try {
      console.log('Loading member data for user:', userIdentifier);
      
      // Encode the user identifier to make it safe for Firebase paths
      const encodedIdentifier = encodeURIComponent(userIdentifier).replace(/\./g, '_').replace(/[#$\[\]]/g, '_');
      
      // First try to find data by encoded email
      const memberRef = ref(database, `members/${encodedIdentifier}`);
      const snapshot = await get(memberRef);
      
      if (snapshot.exists()) {
        const data = snapshot.val();
        console.log('Found member data:', data);
        setMemberData(data);
        setHasExistingData(true);
        Alert.alert('Success', 'Member data loaded successfully!');
      } else {
        // If not found by email, try by UID
        const user = auth.currentUser;
        if (user && userIdentifier !== user.uid) {
          const uidRef = ref(database, `members/${user.uid}`);
          const uidSnapshot = await get(uidRef);
          
          if (uidSnapshot.exists()) {
            const data = uidSnapshot.val();
            console.log('Found member data by UID:', data);
            setMemberData(data);
            setHasExistingData(true);
            Alert.alert('Success', 'Member data loaded successfully!');
          } else {
            console.log('No existing data found for user:', userIdentifier);
            setHasExistingData(false);
            Alert.alert('Welcome!', 'No existing member data found. You can now fill in your member details below.');
          }
        } else {
          console.log('No existing data found for user:', userIdentifier);
          setHasExistingData(false);
          Alert.alert('Welcome!', 'No existing member data found. You can now fill in your member details below.');
        }
      }
    } catch (error) {
      console.error('Error loading member data:', error);
      Alert.alert('Error', 'Failed to load member data. Please check your connection and try again.');
    } finally {
      setDataLoading(false);
    }
  };

  const saveMemberData = async () => {
    const user = auth.currentUser;
    if (!user) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }

    // Validate required fields
    if (!memberData.name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    if (!memberData.memberId.trim()) {
      Alert.alert('Error', 'Please enter your Member ID');
      return;
    }

    if (!memberData.skillIndiaId.trim()) {
      Alert.alert('Error', 'Please enter your Skill India MESPC ID');
      return;
    }

    if (!memberData.membershipCategory.trim()) {
      Alert.alert('Error', 'Please enter your Membership Category');
      return;
    }

    setLoading(true);
    try {
      console.log('Saving member data for user:', user.email || user.uid);
      console.log('Data to save:', memberData);
      
      // Save data using encoded email as key if available, otherwise use UID
      const userKey = user.email || user.uid;
      const encodedUserKey = encodeURIComponent(userKey).replace(/\./g, '_').replace(/[#$\[\]]/g, '_');
      const memberRef = ref(database, `members/${encodedUserKey}`);
      await set(memberRef, memberData);
      setHasExistingData(true);
      Alert.alert('Success', 'Member details saved successfully!');
    } catch (error) {
      console.error('Error saving member data:', error);
      Alert.alert('Error', 'Failed to save member details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof MemberData, value: string) => {
    setMemberData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const openMenu = () => {
    setMenuVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: width,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setMenuVisible(false));
  };

  // Determine if a field should be editable
  const isFieldEditable = (fieldName: string) => {
    if (dataLoading) return false;
    
    // If no existing data, all fields are editable
    if (!hasExistingData) return true;
    
    // If existing data exists, only certain fields remain editable
    const editableFields = ['name', 'dateOfBirth', 'itPan', 'aadharNumber', 'voterId', 'fatherName', 'motherName', 'residentialAddress', 'state', 'district', 'pinCode', 'joinedOnCourse', 'completedOn', 'optedForMembershipOn'];
    return editableFields.includes(fieldName);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Overlay menu */}
        {menuVisible && (
          <TouchableOpacity style={styles.menuOverlay} activeOpacity={1} onPress={closeMenu} />
        )}
        <Animated.View style={[styles.menu, { right: slideAnim }]}> 
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Menu</Text>
            <Text style={styles.menuItem} onPress={() => { closeMenu(); router.push('/MemberDetails'); }}>Profile</Text>
            
            <Text style={styles.menuItem} onPress={() => { closeMenu(); router.push('/certificates'); }}>Certificates</Text>
            <Text style={styles.menuItem} onPress={() => { closeMenu(); router.push('/marksheets'); }}>Marksheets</Text> 
            <Text style={styles.menuItemLogout} onPress={() => { closeMenu(); auth.signOut().then(() => router.replace('/memberlogin')); }}>Log Out</Text>
          </View>
        </Animated.View>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={router.back}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.hamburgerButton} onPress={openMenu}>
            <Text style={styles.hamburgerText}>☰</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topCard}>
          {/* Profile photo: fallback to a default if not set */}
          <Image
            source={memberData.profilePhotoUrl ? { uri: memberData.profilePhotoUrl } : require('../../assets/images/profile.jpg')}
            style={styles.profileImage}
          />
          {/* IMS logo, always shown */}
          <View style={styles.logoCard}>
            <Image
              source={require('../../assets/images/ICTPL_image.jpg')}
              style={styles.logo}
            />
          </View>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.detailsTitle}>
            {hasExistingData ? 'Member Details' : 'Create Member Profile'}
          </Text>
          
          {dataLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#333" />
              <Text style={styles.loadingText}>Loading member data...</Text>
            </View>
          )}
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Name *</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Enter your name" 
              value={memberData.name}
              onChangeText={(text) => updateField('name', text)}
              editable={isFieldEditable('name')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Member ID *</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.memberId}
              onChangeText={(text) => updateField('memberId', text)}
              editable={isFieldEditable('memberId')}
              placeholder="Enter your Member ID"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Skill India MESPC ID *</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.skillIndiaId}
              onChangeText={(text) => updateField('skillIndiaId', text)}
              editable={isFieldEditable('skillIndiaId')}
              placeholder="Enter your Skill India MESPC ID"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Membership Category *</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.membershipCategory}
              onChangeText={(text) => updateField('membershipCategory', text)}
              editable={isFieldEditable('membershipCategory')}
              placeholder="Enter your Membership Category"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Date Of Birth</Text>
            <TextInput 
              style={styles.input} 
              placeholder="DD-MM-YYYY" 
              value={memberData.dateOfBirth}
              onChangeText={(text) => updateField('dateOfBirth', text)}
              editable={isFieldEditable('dateOfBirth')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>IT PAN</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.itPan}
              onChangeText={(text) => updateField('itPan', text)}
              editable={isFieldEditable('itPan')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Aadhar Number</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.aadharNumber}
              onChangeText={(text) => updateField('aadharNumber', text)}
              editable={isFieldEditable('aadharNumber')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Voter ID</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.voterId}
              onChangeText={(text) => updateField('voterId', text)}
              editable={isFieldEditable('voterId')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Father name</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.fatherName}
              onChangeText={(text) => updateField('fatherName', text)}
              editable={isFieldEditable('fatherName')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Mother name</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.motherName}
              onChangeText={(text) => updateField('motherName', text)}
              editable={isFieldEditable('motherName')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Residential Address</Text>
            <TextInput 
              style={[styles.input, styles.multilineInput]} 
              value={memberData.residentialAddress}
              onChangeText={(text) => updateField('residentialAddress', text)}
              editable={isFieldEditable('residentialAddress')}
              multiline={true}
              numberOfLines={3}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>State</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.state}
              onChangeText={(text) => updateField('state', text)}
              editable={isFieldEditable('state')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>District</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.district}
              onChangeText={(text) => updateField('district', text)}
              editable={isFieldEditable('district')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>PIN CODE</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.pinCode}
              onChangeText={(text) => updateField('pinCode', text)}
              editable={isFieldEditable('pinCode')}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Joined on course</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.joinedOnCourse}
              onChangeText={(text) => updateField('joinedOnCourse', text)}
              editable={isFieldEditable('joinedOnCourse')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Completed On</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.completedOn}
              onChangeText={(text) => updateField('completedOn', text)}
              editable={isFieldEditable('completedOn')} 
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Opted For membership On</Text>
            <TextInput 
              style={styles.input} 
              value={memberData.optedForMembershipOn}
              onChangeText={(text) => updateField('optedForMembershipOn', text)}
              editable={isFieldEditable('optedForMembershipOn')} 
            />
          </View>
         
          <TouchableOpacity 
            style={[styles.updateButton, (loading || dataLoading) && styles.updateButtonDisabled]} 
            onPress={saveMemberData}
            disabled={loading || dataLoading}
          >
            <Text style={styles.updateButtonText}>
              {loading ? 'Saving...' : (hasExistingData ? 'Update' : 'Create Profile')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 10,
    zIndex: 2,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 5,
    paddingTop:30
  },
  backText: {
    color: '#000',
    fontSize: 24,
    fontWeight: 'bold',
  },
  hamburgerButton: {
    padding: 5,
    paddingTop:30
   
  },
  hamburgerText: {
    color: '#000',
    fontSize: 28,
    fontWeight: 'bold',
  },
  topCard: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-start',
  marginTop: 30,
  paddingHorizontal: 20,
  marginBottom: 10,
},

profileImage: {
  width: 120,
  height: 120,
  borderRadius: 60,
  borderWidth: 4,
  borderColor: '#fff',
  marginLeft: 30,
  marginTop: 30,
  shadowColor: '#800080', // purple shadow
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.3,
  shadowRadius: 20,
  elevation: 6,
},

logoCard: {
  backgroundColor: '#fff',
  borderRadius: 16,
  padding: 8,
  marginLeft: 60,
  marginTop:20,
  elevation: 4,
  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowRadius: 20,
  shadowOffset: { width: 3, height: 2 },
  alignItems: 'center',
},
  logo: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  menu: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: width * 0.7,
    backgroundColor: '#1e3a8a',
    zIndex: 10,
    elevation: 10,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  menuOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.2)',
    zIndex: 9,
  },
  menuContent: {
    marginTop: 60,
    padding: 24,
  },
  menuTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  menuItem: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 18,
    fontWeight: 'bold',
  },
  menuItemLogout: {
    color: '#ff0000',
    fontSize: 18,
    marginTop: 10,
    fontWeight: 'bold',
  },
  detailsContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 16,
    padding: 20,
    marginTop: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#222',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#222',
    fontWeight: '400',
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  inputBoldItalic: {
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#222',
  },
  updateButton: {
    backgroundColor: '#333',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  updateButtonDisabled: {
    backgroundColor: '#999',
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
});

export default ProfileScreen;