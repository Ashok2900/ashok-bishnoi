import { StyleSheet } from 'react-native';
import { colors } from './globalStyles';

export const eventDetailStyles = StyleSheet.create({
    safearea: { flex: 1 },
    container: {
        padding: 16,
    },
    imageWrapper: {
        position: 'relative',
        marginBottom: 16,
    },
    banner: {
        width: '100%',
        height: 220,
        borderRadius: 16,
    },
    backButton: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: 20,
        padding: 6,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 6,
        color: colors.text,
    },
    date: {
        fontSize: 14,
        color: colors.lightText,
        marginBottom: 12,
    },
    description: {
        fontSize: 15,
        color: colors.text,
        lineHeight: 22,
        marginBottom: 20,
    },
    speakerList: {
        marginTop: 10,
    },
    speakerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        elevation: 2,
    },
    speakerImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
    },
    speakerInfo: {
        flex: 1,
    },
    speakerName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    speakerTitle: {
        fontSize: 14,
        color: colors.lightText,
    },
});
