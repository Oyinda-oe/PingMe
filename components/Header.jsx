import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { View } from 'react-native-web';
import { theme } from '../constants/theme';
import { hp } from '../helpers/common';
import BackButton from './BackButton';


const Header = ({title, showBackButton=true, mb=10}) => {
    const {currentTheme} = useContext(theme);
    const router = useRouter();
    return (
        <View style={[styles.container, {marginBottom: mb}]}>
            {
                showBackButton && (
                    <View style={styles.BackButton}>
                        <BackButton router={router} />
                    </View>
                )
            }
            <Text style={[styles.title, {color: currentTheme.colors.text}]}>{title || ""}</Text>
        </View>
    )
}

export default Header;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        alignItems: 'center',
        marginTop: 5,
        gap: 10,
    },
    BackButton: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: hp(2.7),
        fontWeight: theme.fonts.semibold,
        color: theme.colors.textDark,
    },
    BackButton: {
        position: 'absolute',
        left: 0,
    }
})