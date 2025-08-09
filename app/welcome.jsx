import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { FlatList, Image, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import ScreenWrapper from '../components/ScreenWrapper';
import { theme } from '../constants/theme';
import { hp, wp } from '../helper/common';


const images = [
    require('../assets/images/Image-1.png'),
    require('../assets/images/Image-2.png'),
    require('../assets/images/Image-3.png'),
    require('../assets/images/Image-4.png'),
];

const welcome = () => {
    const flatListRef = useRef(null);
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => {
            const nextIndex = (prevIndex + 1) % images.length;
            flatListRef.current.scrollToIndex({ index: nextIndex, animated: true});
            return nextIndex;
        });
        },1500);
        return () => clearInterval(interval);
    }, []);

  return (
    <ScreenWrapper bg={'#fff'}>
        <StatusBar style="dark" />
        <View style={styles.container}>
            <FlatList 
                ref={flatListRef}
                data={images}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                    <Image style={styles.welcomeImage} resizeMode='contain' source={item}/>
                ) }
            />
            {/* Title*/}
            <View style={{ gap: 20,}}>
                <Text style={styles.title}>MoChat</Text>
                <Text style={styles.punchline}>
                   Where you get everything at your fingertips. From groceries to electronics, we have it all.
                </Text>
            </View>

            {/* Footer*/}
            <View style={styles.footer}>
                <Button
                    title='Get Started'
                    onPress={() => router.push('signUp')}
                    buttonStyle={{ marginHorizontal: wp(3)}}
                />
                <View style={styles.buttonContainer}>
                    <Text style={styles.loginText}>Already have an account</Text>
                    <Pressable onPress={() => router.push('login')}>
                        <Text style={[styles.loginText, { color: theme.colors.primary, fontWeight: theme.fonts.semibold}]}>
                            Login
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    </ScreenWrapper>
  )
}

export default welcome

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingHorizontal: wp(4),
        //backgroundColor: '#004f70',
    },
    welcomeImage: {
        width: wp(100),
        height: hp(30),
        alignSelf: 'center',
    },
    title: {
        color: theme.colors.text,
        fontSize: hp(9),
        textAlign: 'center',
        fontWeight: theme.fonts.extraBold,
    },
    punchline: {
        textAlign: 'center',
        paddingHorizontal: wp(12),
        fontSize: hp(1.9),
        color: theme.colors.text,
        paddingBottom: 100,
    },
    footer: {
        gap: 30,
        width: '100%',
        paddingBottom: 60,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },
    loginText: {
        textAlign: 'center',
        color: theme.colors.text,
        fontSize: hp(1.6),
        margin: 1,
    }
})