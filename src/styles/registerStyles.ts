import { StyleSheet } from 'react-native';
import { colors } from './globalStyles';

export const registerStyles = StyleSheet.create({
    container: {
        paddingBottom: 40,
    },
    bannerContainer: {
        position: 'relative',
        marginBottom: 20,
    },
    banner: {
        width: '100%',
        height: 220,

    },
    bannerText: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 6,
        textAlign: 'center',
        color: colors.text,
    },
    subtitle: {
        fontSize: 14,
        color: colors.lightText,
        marginBottom: 20,
        textAlign: 'center',
    },
    form: {
        marginBottom: 20,
        marginHorizontal: 20,
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 14,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    button: {
        borderRadius: 30,
        paddingVertical: 14,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    backButton: {
        position: 'absolute',
        top: 16,
        left: 16,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 20,
        padding: 8,
        zIndex: 10,
    },
    keyboard: { flex: 1 },
});
