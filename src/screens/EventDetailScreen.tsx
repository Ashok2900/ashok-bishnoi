import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { globalStyles } from '../styles/globalStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../navigation/types';
import { eventDetailStyles } from '../styles/eventDetailStyles';
import { Event, Speaker } from '../types';

type EventDetailRouteProp = RouteProp<RootStackParamList, 'EventDetail'>;
type NavProp = NativeStackNavigationProp<RootStackParamList, 'EventDetail'>;

const EventDetailScreen: React.FC = () => {
  const route = useRoute<EventDetailRouteProp>();
  const navigation = useNavigation<NavProp>();

  const { event } = route.params as { event: Event };

  return (
    <SafeAreaView edges={['top']} style={eventDetailStyles.safearea}>
      <ScrollView contentContainerStyle={eventDetailStyles.container}>
        <View style={eventDetailStyles.imageWrapper}>
          <Image source={event.image} style={eventDetailStyles.banner} />
          <TouchableOpacity
            style={eventDetailStyles.backButton}
            onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text style={eventDetailStyles.title}>{event.title}</Text>
        <Text style={eventDetailStyles.date}>
          {event.date} • {event.time}
        </Text>
        {event.description && (
          <Text style={eventDetailStyles.description}>{event.description}</Text>
        )}

        <Text style={globalStyles.subtitle}>Speakers</Text>
        <View style={eventDetailStyles.speakerList}>
          {event.speakers?.map((speaker: Speaker) => (
            <TouchableOpacity
              key={speaker.id}
              style={eventDetailStyles.speakerCard}
              onPress={() => navigation.navigate('SpeakerDetails', { speaker })}>
              <Image source={speaker.image} style={eventDetailStyles.speakerImage} />
              <View style={eventDetailStyles.speakerInfo}>
                <Text style={eventDetailStyles.speakerName}>{speaker.name}</Text>
                <Text style={eventDetailStyles.speakerTitle}>{speaker.title}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={globalStyles.button}
          onPress={() => navigation.navigate('Register', { eventId: event.id })}>
          <Text style={globalStyles.buttonText}>Register Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EventDetailScreen;
