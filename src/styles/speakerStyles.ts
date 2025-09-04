import { StyleSheet } from 'react-native';
import { colors } from './globalStyles';

export const SpeakersStyles = StyleSheet.create({
  speakerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  speakerImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  speakerInfo: {
    flex: 1,
  },
  name:{ fontWeight: 'bold' },
  title:{ color: colors.lightText, marginBottom: 4 },
  bio:{ fontSize: 12 }
});