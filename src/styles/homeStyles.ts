// src/styles/homeStyles.ts
import { StyleSheet } from 'react-native';
import { colors } from './globalStyles';


export const HomeStyles = StyleSheet.create({
    safearea:{ flex: 1 },
    featuredEventImage: {
        width: '100%',
        height: 150,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    featuredEventContent: {
        padding: 16,
    },
    speakerImage: {
        width: 200,
        height: 200,
        resizeMode:'stretch',
        marginBottom: 12,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    horizontalScrollContainer: {
        marginBottom: 24,
    },
    horizontalScrollContent: {
        paddingHorizontal: 8,
    },
    eventCard: {
        width: 300,
        marginRight: 16,
    },
    speakerCard: {
        width: 200,
        marginRight: 16,
        paddingTop: 0,
        alignItems: 'center',
    },
    speakerName: {
        fontWeight: 'bold',
        textAlign: 'center',
    },
    speakerTitle: {
        color: colors.lightText,
        fontSize: 12,
        textAlign: 'center',
    },
});