import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    Linking,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const HomeScreen = () => {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar hidden={true} />
            <ScrollView style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <Image
                        source={require('../../assets/images/ICTPL_image.jpg')} // Replace with actual logo path
                        style={styles.logo}
                    />
                    <Text style={styles.headerText}>Institute of Chartered{'\n'}Tax Practitioners India</Text>
                </View>

                {/* Navigation */}
                <View style={styles.nav}>
                    <TouchableOpacity onPress={() => router.push('/')}>
                        <Text style={styles.navItem}>Home</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => router.push('/explore')}>
                        <Text style={styles.navItem}>About Us</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => router.push('/MemberDetails')}>
                        <Text style={styles.navItem}>Member Details</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => router.push('/memberlogin')}>
                        <Text style={styles.navItem}>Member Login</Text>
                    </TouchableOpacity>
                </View>

                {/* Institute News */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>INSTITUTE NEWS</Text>
                    <View style={styles.container1}>
                        <Text style={styles.newsItem}>1. ICTPI RPL Batch convocation will happen shortly</Text>
                        <TouchableOpacity onPress={() => Linking.openURL('https://example.com/registration')}>
                            <Text style={styles.newsItem2}>
                                2. Chartered Tax Practitioner course registrations are open
                            </Text>
                        </TouchableOpacity>
                        <Text style={styles.newsItem}>
                            3. CTPRI Course study materials & exam portal is being updated and new academic materials will
                            be released soon! Currently EBooks are available and are being distributed
                        </Text>
                        <Text style={styles.newsItem}>
                            4. Consultant (Chartered Tax Practitioners) Course is fully NSQF Aligned at Level 5
                        </Text>
                        <TouchableOpacity onPress={() => Linking.openURL('https://example.com/nqr')}>
                            <Text style={styles.newsItem2}>
                                5. Chartered Tax Practitioners course is awarded by MEPSS-SSC & is now in National
                                Qualification Register. As approved by NSQC of NCVET
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Institute's Gallery */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>INSTITUTE'S GALLERY</Text>
                    <Image
                        source={{ uri: 'https://example.com/gallery.jpg' }} // Replace with actual gallery image URL
                        style={styles.galleryImage}
                    />
                </View>

                {/* Banners and Editorials */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>BANNERS and EDITORIALS</Text>
                    <Image
                        source={{ uri: 'https://example.com/gallery.jpg' }} // Replace with actual gallery image URL
                        style={styles.galleryImage}
                    />
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>INSTITUTE OF CHARTERED TAX PRACTITIONERS INDIA</Text>
                    <Text style={styles.footerText2}>
                        (Registered Professional Body of Enrolled Tax Practitioners of the Nation)
                    </Text>
                    <Text style={styles.footerText3}>Registered Address:</Text>
                    <Text style={styles.footerText3}>TPI Bhavan 313, 9th Main, 26th Cross,</Text>
                    <Text style={styles.footerText3}>Banashankari Stage II, Bangalore - 560070</Text>
                    <Text style={styles.footerText3}>Karnataka-IN</Text>
                    <TouchableOpacity onPress={() => Linking.openURL('mailto:info@ictpi.in')}>
                        <Text style={styles.footerText4}>Email: info@ictpi.in</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('tel:7019063788')}>
                        <Text style={styles.footerText4}>Tel: 7019063788</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://example.com/disclaimer')}>
                        <Text style={styles.footerText5}>Disclaimer</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://example.com/privacy')}>
                        <Text style={styles.footerText5}>Privacy policy</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://example.com/refund')}>
                        <Text style={styles.footerText5}>Refund policy</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://example.com/terms')}>
                        <Text style={styles.footerText5}>Terms and conditions</Text>
                    </TouchableOpacity>
                    <Text style={styles.footerText3}>© 2021 by ICTPI</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#1a237e',
        paddingTop: 50,
    },
    logo: {
        width: 100,
        height: 100,
        marginRight: 10,
    },
    headerText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        fontStyle: 'italic',
    },
    nav: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    navItem: {
        fontSize: 12,
        color: '#000000',
        backgroundColor: '#efc58d',
        borderRadius: 8,
        textAlign: 'center',
        padding: 6,
    },
    section: {
        padding: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#1a237e',
        marginLeft: 10,
        justifyContent: 'center',
        textAlign: 'center',
    },
    newsItem: {
        fontSize: 14,
        marginBottom: 5,
        marginLeft: 7,
    },
    newsItem2: {
        fontSize: 14,
        marginLeft: 7,
        marginBottom: 5,
        textDecorationLine: 'underline',
    },
    galleryImage: {
        width: '100%',
        height: 200,
        backgroundColor: '#e0e0e0', // Placeholder color
    },
    footer: {
        padding: 10,
        backgroundColor: '#746c75',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 14,
        color: '#FCFCFC',
        textAlign: 'center',
    },
    footerText2: {
        fontSize: 10,
        color: '#FCFCFC',
        textAlign: 'center',
    },
    footerText3: {
        fontSize: 12,
        color: '#FCFCFC',
        textAlign: 'center',
    },
    footerText4: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FCFCFC',
        marginLeft: 15,
    },
    footerText5: {
        fontSize: 11,
        textDecorationLine: 'underline',
        marginTop: 3,
        color: '#FCFCFC',
    },
    container1: {
        padding: 16,
        margin: 16,
        borderColor: '#f0c75b',
        borderWidth: 5,
    },
});

export default HomeScreen;