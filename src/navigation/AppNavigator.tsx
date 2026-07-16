/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/HomeScreen';
import ScheduleScreen from '../screens/ScheduleScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { colors } from '../styles/globalStyles';
import SpeakerDetailsScreen from '../screens/SpeakerDetailsScreen';
import { RootStackParamList, RootTabParamList } from './types';
import EventDetailScreen from '../screens/EventDetailScreen';
import QRCodeScreen from '../screens/QrCodeScreen';
import CalendarScreen from '../screens/CalendarScreen';
import { linking } from './linking';



const Tab = createBottomTabNavigator<RootTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TabNavigator: React.FC = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName = '';

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Schedule') {
                        iconName = focused ? 'calendar' : 'calendar-outline';
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Schedule" component={ScheduleScreen} />
        </Tab.Navigator>
    );
};

const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer linking={linking}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Tabs" component={TabNavigator} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="SpeakerDetails" component={SpeakerDetailsScreen} />
                <Stack.Screen name="EventDetail" component={EventDetailScreen} />
                <Stack.Screen name="QRCodeScreen" component={QRCodeScreen} />
                <Stack.Screen name="Calendar" component={CalendarScreen} />

            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
