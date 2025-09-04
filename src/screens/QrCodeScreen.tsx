import React from 'react';
import { View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { RouteProp, useRoute } from '@react-navigation/native';
import { useRegistrationStore } from '../store/zustand/useRegistrationStore';

type QRRouteProp = RouteProp<{ QRCodeScreen: { registrationId: string } }, 'QRCodeScreen'>;

const QRCodeScreen: React.FC = () => {
  const route = useRoute<QRRouteProp>();
  const { registrationId } = route.params;

  const registration = useRegistrationStore((state) =>
    state.registrations.find((r) => r.id === registrationId)
  );

  if (!registration) {
    return <Text>No registration found</Text>;
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20,width:300 }}>
        Your Event Ticket
      </Text>
      <QRCode
        value={JSON.stringify({
          regId: registration.id,
          name: registration.name,
          eventId: registration.eventId,
        })}
        size={220}
      />
      <Text style={{ marginTop: 20,width:300 ,backgroundColor:'red' }}>{registration.name}</Text>
      <Text style={{backgroundColor:'red' }}>{registration.ticketType}</Text>
    </View>
  );
};

export default QRCodeScreen;
