import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import ImagePath from '../assets';
import { registerStyles } from '../styles/registerStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRegistrationStore } from '../store/zustand/useRegistrationStore';
import uuid from 'react-native-uuid';
import { RootStackParamList } from '../navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { upcomingEvents } from '../data/mockData';

type RegisterRouteProp = RouteProp<RootStackParamList, 'Register'>;
type NavProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC = () => {
    const addRegistration = useRegistrationStore((state) => state.addRegistration);
    const route = useRoute<RegisterRouteProp>();
    console.log('route==>', route)
    const navigation = useNavigation<NavProp>();
    const { eventId } = route.params;
    const [name, setName] = useState('Ashok');
    const [email, setEmail] = useState('aks@yopmail.com');
    const [phone, setPhone] = useState('1234546');
    const [ticketType, setTicketType] = useState('Employee');
    const [notes, setNotes] = useState('vjkjhkjhjkzcv');

    const handleSubmit = () => {
        const event = upcomingEvents.find(e => e.id === eventId);

        const newReg = {
            id: uuid.v4().toString(),
            name,
            email,
            phone,
            ticketType,
            notes,
            eventId,
            eventName: event?.title || '',
            speakers: event?.speakers.map(s => ({ name: s.name, title: s.title })) || [],
        };

        addRegistration(newReg);
        console.log('Registration successful:', newReg);

        navigation.navigate('QRCodeScreen', { registrationId: newReg.id });
    };

    return (
        <KeyboardAvoidingView
            style={registerStyles.keyboard}

            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
            <SafeAreaView edges={['top']}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={registerStyles.container}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={registerStyles.bannerContainer}>
                        <Image source={ImagePath.annual} style={registerStyles.banner} />
                        <TouchableOpacity
                            style={registerStyles.backButton}
                            onPress={() => navigation.goBack()}
                        >
                            <Ionicons name="arrow-back" size={22} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    <Text style={registerStyles.bannerText}>
                        Annual Tech Conference 2025
                    </Text>
                    <Text style={registerStyles.subtitle}>
                        Fill in your details below
                    </Text>
                    <View style={registerStyles.form}>
                        <TextInput
                            placeholder="Full Name"
                            style={registerStyles.input}
                            value={name}
                            onChangeText={setName}
                        />
                        <TextInput
                            placeholder="Email Address"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"

                            style={registerStyles.input}
                        />
                        <TextInput
                            placeholder="Phone Number"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                            style={registerStyles.input}
                        />
                        <TextInput
                            placeholder="Ticket Type (VIP / Student / Free)"
                            value={ticketType}
                            onChangeText={setTicketType}
                            style={registerStyles.input}
                        />
                        <TextInput
                            placeholder="Additional Notes"
                            value={notes}
                            onChangeText={setNotes}
                            multiline
                            numberOfLines={4}
                            style={[registerStyles.input, registerStyles.textArea]}
                        />
                    </View>

                    <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
                        <Text style={globalStyles.buttonText}>Submit</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
};

export default RegisterScreen;
