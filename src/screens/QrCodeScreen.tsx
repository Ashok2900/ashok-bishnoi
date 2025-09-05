import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useRegistrationStore } from '../store/zustand/useRegistrationStore';
import ViewShot from 'react-native-view-shot';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { QRCodeStyles } from '../styles/qrCodeStyle';
import { speakerDetailsStyles } from '../styles/speakerDetailsStyles';

type QRRouteProp = RouteProp<{ QRCodeScreen: { registrationId: string } }, 'QRCodeScreen'>;

const QRCodeScreen: React.FC = () => {
    const navigation = useNavigation();
    const route = useRoute<QRRouteProp>();
    const { registrationId } = route.params;

    const registration = useRegistrationStore((state) =>
        state.registrations.find((r) => r.id === registrationId)
    );
    console.log(registration, 'regisdata')

    const viewShotRef = useRef<ViewShot>(null);

    if (!registration) {
        return (
            <View style={QRCodeStyles.centered}>
                <Text style={QRCodeStyles.errorText}>No registration found</Text>
            </View>
        );
    }


    const handleDownload = async () => {
        try {
            const uri = await viewShotRef.current?.capture?.();
            if (!uri) return;

            const destPath = `${RNFS.DocumentDirectoryPath}/ticket-${registration.id}.png`;
            await RNFS.moveFile(uri, destPath);
            Alert.alert(`Ticket saved at: ${destPath}`);
        } catch (err) {
            console.error(err);
        }
    };


    const handleShare = async () => {
        try {
            const uri = await viewShotRef.current?.capture?.();
            if (!uri) return;

            await Share.open({
                url: 'file://' + uri,
                type: 'image/png',
                message: `Here is my ticket for ${registration.eventName}`,
            });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <SafeAreaView style={QRCodeStyles.container}>
            <TouchableOpacity
                style={speakerDetailsStyles.backButton}
                onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>
            <ViewShot ref={viewShotRef} options={{ format: 'png', quality: 0.9 }}>
                <View style={QRCodeStyles.ticketCard}>
                    <Text style={QRCodeStyles.title}>Your Event Ticket</Text>

                    <View style={QRCodeStyles.qrWrapper}>
                        <QRCode
                            value={JSON.stringify({
                                regId: registration.id,
                                name: registration.name,
                                eventName: registration.eventName,
                                ticketType: registration.ticketType,
                                speakers: registration.speakers,
                            })}
                            size={200}
                        />
                    </View>

                    <Text style={QRCodeStyles.name}>{registration.name}</Text>
                    <Text style={QRCodeStyles.ticketType}>{registration.ticketType}</Text>
                    <Text style={QRCodeStyles.eventId}>Event: {registration.eventName}</Text>

                    {registration.speakers?.map((sp, idx) => (
                        <Text key={idx} style={QRCodeStyles.speakerText}>
                            Speaker: {sp.name} — {sp.title}
                        </Text>
                    ))}
                </View>

            </ViewShot>

            <View style={QRCodeStyles.actions}>
                <TouchableOpacity style={QRCodeStyles.buttonSecondary} onPress={handleDownload}>
                    <Text style={QRCodeStyles.buttonTextSecondary}>Download</Text>
                </TouchableOpacity>
                <TouchableOpacity style={QRCodeStyles.buttonPrimary} onPress={handleShare}>
                    <Text style={QRCodeStyles.buttonTextPrimary}>Share</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default QRCodeScreen;
