/* eslint-disable @typescript-eslint/no-unused-vars */
// CalendarEvent.js
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Button,
  Text,
  Platform,
  Alert,
} from 'react-native';
import RNCalendarEvents, { Calendar } from 'react-native-calendar-events';

const EventComponent = () => {
  const [eventTitle, setEventTitle] = useState('Gym Workout');
  const [eventLocation, setEventLocation] = useState('Jaipur');
  const [eventId, setEventId] = useState('');
  const [calendars, setCalendars] = useState<Calendar[]>([]);
  const [pickedCal, setPickedCal] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadCalendarsAndPermissions();
  }, []);

  const loadCalendarsAndPermissions = async () => {
    try {
      setIsLoading(true);
      const perms = await RNCalendarEvents.requestPermissions();
      if (perms === 'authorized') {
        const allCalendars = await RNCalendarEvents.findCalendars();
        const primaryCal = allCalendars.find(
          (cal) => cal.isPrimary && cal.allowsModifications
        );
        setCalendars(allCalendars);
        setPickedCal(primaryCal);
      } else {
        console.log('Calendar permission denied.');
        Alert.alert('Permission Denied', 'Calendar access permission is required to create events.');
      }
    } catch (error) {
      console.log('Error while fetching calendars:', error);
      Alert.alert('Error', 'Failed to load calendars.');
    } finally {
      setIsLoading(false);
    }
  };

  // Event creation function
  const createEvent = async () => {
    if (!eventTitle.trim()) {
      Alert.alert('Error', 'Please enter an event title');
      return;
    }

    try {
      setIsLoading(true);
      const savedEventId = await RNCalendarEvents.saveEvent(eventTitle, {
        calendarId: Platform.OS === 'android' ? pickedCal?.id : undefined,
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        location: eventLocation,
      });

      setEventId(savedEventId);
      Alert.alert('Success', 'Event saved successfully!');
      
      setEventTitle('');
      setEventLocation('');
    } catch (error) {
      console.log('Error while saving event:', error);
      Alert.alert('Error', 'Failed to save event. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Event fetching function
  const fetchEvent = async () => {
    if (!eventId) {
      Alert.alert('Error', 'No event ID available. Please create an event first.');
      return;
    }

    try {
      setIsLoading(true);
      const eventData = await RNCalendarEvents.findEventById(eventId);
      console.log('Event Data:', eventData);
      
      if (eventData) {
        Alert.alert(
          'Event Found', 
          `Title: ${eventData.title}\nLocation: ${eventData.location || 'N/A'}`
        );
      } else {
        Alert.alert('Not Found', 'Event not found with the provided ID.');
      }
    } catch (error) {
      console.log('Error while fetching event:', error);
      Alert.alert('Error', 'Failed to fetch event. Please check the event ID.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calendar Event Manager</Text>
      
      <TextInput
        style={styles.textInput}
        placeholder="Enter Event Title"
        value={eventTitle}
        onChangeText={setEventTitle}
      />
      
      <TextInput
        style={[styles.textInput, styles.multilineInput]}
        placeholder="Enter Event Location"
        value={eventLocation}
        onChangeText={setEventLocation}
        multiline={true}
        numberOfLines={2}
      />

      <View style={styles.buttonContainer}>
        <Button 
          title={isLoading ? "Saving..." : "Save Event"} 
          onPress={createEvent} 
          disabled={isLoading}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button 
          title={isLoading ? "Fetching..." : "Fetch Event"} 
          onPress={fetchEvent} 
          disabled={isLoading || !eventId}
        />
      </View>

      {eventId ? (
        <Text style={styles.eventIdText}>Event ID: {eventId}</Text>
      ) : null}

      {isLoading && (
        <Text style={styles.loadingText}>Processing...</Text>
      )}
    </View>
  );
};

// Styles for the components
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: 'white',
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginBottom: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
  eventIdText: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#e3f2fd',
    borderRadius: 6,
    textAlign: 'center',
    color: '#1976d2',
    fontSize: 14,
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 10,
    color: '#666',
    fontStyle: 'italic',
  },
});

export default EventComponent;