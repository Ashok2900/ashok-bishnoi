import { StyleSheet } from 'react-native';
import { colors } from './globalStyles';

export const scheduleStyles = StyleSheet.create({
  screenTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 32,
  },
  sectionHeaderGradient: {
    height: 50,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 25,
    marginBottom: 10,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    color: '#2c3e50',
  },
  cardTime: {
    fontSize: 14,
    color: colors.lightText,
    marginBottom: 6,
  },
  cardSpeaker: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
  },
  noEventView: {flex:1,justifyContent: 'center', alignItems: 'center' },
  noEventIcon: { width: 70, height: 70, resizeMode: 'contain' }
});
