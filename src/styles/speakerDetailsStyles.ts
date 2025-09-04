import { StyleSheet } from 'react-native';
import { colors } from './globalStyles';

export const speakerDetailsStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  image: {
    width: 140,
    height: 140,
    resizeMode:'stretch',
    borderRadius: 70,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: colors.lightText,
    marginBottom: 16,
  },
  bio: {
    fontSize: 14,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    gap: 16,
  },
  sessionContainer: {
    width: '100%',
  },
  sessionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: colors.primary,
  },
  sessionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sessionName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  sessionTime: {
    fontSize: 14,
    color: colors.lightText,
  },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 16,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 20,
        padding: 8,
        zIndex: 10,
    },
});
