import React, { useRef } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { HomeStyles } from '../styles/homeStyles';
import EventCard from '../components/EventCard';
import { upcomingEvents, featuredSpeakers } from '../data/mockData';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import EventCarousel from '../components/EventCarousel';

const HomeScreen: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const carouselRef = useRef<any>(null);

    const handleEventPress = (event: any) => {
        navigation.navigate('EventDetail', { event });

    };

    const handleSkipPress = () => {
        if (carouselRef.current && carouselRef.current.skipToNext) {
            carouselRef.current.skipToNext();
        } else {
            console.log('Skip button pressed but carousel not ready');
        }
    };;

    return (
        <SafeAreaView edges={['top']} style={HomeStyles.safearea}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                style={globalStyles.container}>
                <View style={globalStyles.contentContainer}>
                    <Text style={globalStyles.title}>Event Platform</Text>
                    <EventCarousel
                        events={upcomingEvents}
                        onEventPress={handleEventPress}
                        onSkipPress={handleSkipPress}
                        onCalendarPress={(event) => navigation.navigate("Calendar", { selectedDate: event.date })}
                    />
                    <View style={HomeStyles.horizontalScrollContainer}>
                        <Text style={globalStyles.subtitle}>Upcoming Events</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={HomeStyles.horizontalScrollContent}>
                            {upcomingEvents.map(event => (
                                <EventCard
                                    key={event.id}
                                    onPress={() => navigation.navigate('EventDetail', { event })}

                                    event={event}
                                    style={[HomeStyles.eventCard, globalStyles.cardPadding]}
                                />
                            ))}
                        </ScrollView>
                    </View>


                    <View style={HomeStyles.horizontalScrollContainer}>
                        <Text style={globalStyles.subtitle}>Featured Speakers</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={HomeStyles.horizontalScrollContent}>
                            {featuredSpeakers.map(speaker => (
                                <TouchableOpacity
                                    key={speaker.id}
                                    style={[globalStyles.card, HomeStyles.speakerCard]}
                                    onPress={() =>
                                        navigation.navigate('SpeakerDetails', { speaker })
                                    }
                                >
                                    <Image
                                        source={speaker.image}
                                        style={HomeStyles.speakerImage}
                                    />
                                    <Text style={HomeStyles.speakerName}>{speaker.name}</Text>
                                    <Text style={HomeStyles.speakerTitle}>{speaker.title}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default HomeScreen;
