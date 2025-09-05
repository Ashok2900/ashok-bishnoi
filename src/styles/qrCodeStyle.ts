import { StyleSheet } from 'react-native';
import { colors } from './globalStyles';

export const QRCodeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
  },
  ticketCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  qrWrapper: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 8,
  },
  ticketType: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.primary,
    marginTop: 4,
  },
  eventId: {
    fontSize: 14,
    color: colors.lightText,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 16,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonSecondary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonTextPrimary: {
    color: colors.white,
    fontWeight: '600',
  },
  buttonTextSecondary: {
    color: colors.primary,
    fontWeight: '600',
  },
  speakerText: {
  fontSize: 14,
  color: colors.text,
  marginTop: 6,
  textAlign: 'center',
},

});
