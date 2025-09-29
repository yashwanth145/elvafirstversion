import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
const AboutUsScreen = () => {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar hidden={true} />
            <View style={styles.container}>
                {/* Back Button and Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton}>
                        <Text style={styles.backText} onPress={navigation.goBack}>←</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerText}>About Us</Text>
                </View>

                {/* Vision Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Our Vision</Text>
                    <Text style={styles.sectionContent}>
                        Serving Stakeholders is deemed Service to Government
                    </Text>
                </View>

                {/* Mission Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Our Mission</Text>
                    <Text style={styles.sectionContent}>
                        To Uplift Anyone & Everyone, Assure their Skills Of Functioning
                    </Text>
                </View>

                {/* Description Section */}
                <View style={styles.description}>
                    <Text style={styles.descriptionText}>
                        Institute of Chartered Tax Practitioners India is a body of tax practitioners formed to create a profession of Chartered Tax Practitioners & to protect its members and promote its objects.
                    </Text>
                    <Text style={styles.descriptionText}>
                        The Institute functions as a membership organisation registered under the section 8 of Companies Act 2013 & accordingly it has its own rules and regulations. All persons whose names are entered in the Register of Members at the time of registration of the Institute and will have their names entered in the Register under the Rules and Regulations of the Institute so long as they continue to have their names borne in the said Register shall constitute a body corporate by the name of Institute of Chartered Tax Practitioners India and all such persons shall be known as Members of the Institute.
                    </Text>
                    <Text style={styles.descriptionText}>
                        Further the Institute shall never be construed to be in competition of other statutory professional accounting law or taxation bodies of India. Our institute is rather working as an independent body for upliftment of tax practitioners.
                    </Text>
                    <Text style={styles.descriptionText}>
                        The institute aims at creating a uniform platform & statutory compliance & acceptance of best ethical practices for upliftment of tax practitioners currently practicing tax practitioners.
                    </Text>
                    <Text style={styles.descriptionText}>
                        The Institute shall have perpetual succession and a Common Seal.
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a237e',
        padding:10,
        paddingTop: 50,

    },
    backButton: {
        padding: 5,
    },
    backText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    headerText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    section: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1a237e',
        marginBottom: 5,
        textAlign: 'center',
    },
    sectionContent: {
        fontSize: 16,
        color: '#333',
        fontWeight: 'bold',
    },
    description: {
        padding: 15,
    },
    descriptionText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 10,
        lineHeight: 20,
        textAlign: 'center',
    },
});

export default AboutUsScreen;