import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { speakerDetailsStyles } from '../styles/speakerDetailsStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { HomeStyles } from '../styles/homeStyles';

const SpeakerDetailsScreen: React.FC = ({ route }: any) => {
    const { speaker } = route.params;
    const navigation = useNavigation();

    const openLink = (url: string) => {
        Linking.openURL(url);
    };

    return (
        <SafeAreaView edges={['top']} style={HomeStyles.safearea}>
            <TouchableOpacity style={speakerDetailsStyles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>
            <ScrollView
                style={globalStyles.container}
                contentContainerStyle={speakerDetailsStyles.container}
                showsVerticalScrollIndicator={false}
            >
                <Image source={speaker.image} style={speakerDetailsStyles.image} />

                <Text style={speakerDetailsStyles.name}>{speaker.name}</Text>
                <Text style={speakerDetailsStyles.title}>{speaker.title}</Text>
                <Text style={speakerDetailsStyles.bio}>
                    {speaker.bio || 'This speaker will share insights on technology and innovation.'}
                </Text>

                <View style={speakerDetailsStyles.socialContainer}>
                    <TouchableOpacity onPress={() => openLink('https://www.linkedin.com/')}>
                        <Ionicons name="logo-linkedin" size={28} color="#0A66C2" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => openLink('https://x.com')}>
                        <Ionicons name="logo-twitter" size={28} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => openLink('https://github.com')}>
                        <Ionicons name="logo-github" size={28} color="#000" />
                    </TouchableOpacity>
                </View>

                <View style={speakerDetailsStyles.sessionContainer}>
                    <Text style={speakerDetailsStyles.sessionTitle}>Sessions</Text>
                    {speaker.sessions?.map((session: any) => (
                        <View key={session.id} style={speakerDetailsStyles.sessionCard}>
                            <Text style={speakerDetailsStyles.sessionName}>{session.title}</Text>
                            <Text style={speakerDetailsStyles.sessionTime}>{session.time}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default SpeakerDetailsScreen;
