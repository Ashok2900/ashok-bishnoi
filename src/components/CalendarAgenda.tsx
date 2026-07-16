import React, { useMemo, useCallback } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Agenda, AgendaEntry as RNAgendaEntry } from "react-native-calendars";

interface Registration {
  id: string;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
  notes: string;
  eventId: string;
  eventName: string;
  speakers: { name: string; title: string }[];
  eventDate?: string;
}

interface Props {
  selectedDate?: string;
  registrations?: Registration[];
}

interface MyAgendaEntry extends RNAgendaEntry {
  time?: string;
}

type MyAgendaSchedule = {
  [date: string]: MyAgendaEntry[];
};

type MarkedDateProps = {
  marked?: boolean;
  selected?: boolean;
  dotColor?: string;
  selectedColor?: string;
};

type MarkedDates = {
  [date: string]: MarkedDateProps;
};

const CalendarAgenda: React.FC<Props> = ({ selectedDate, registrations = [] }) => {
   // Create stable today value that doesn't change on every render
   const today = useMemo(() => {
     const now = new Date();
     return now.toISOString().split("T")[0];
   }, []);

   // Ensure selectedDate is not in the past to prevent calendar issues
   const validSelectedDate = useMemo(() => {
     if (!selectedDate) return today;

     // Create date objects for comparison - ensure consistent timezone handling
     const todayObj = new Date(today);
     todayObj.setHours(0, 0, 0, 0);

     const selectedDateObj = new Date(selectedDate);
     selectedDateObj.setHours(0, 0, 0, 0);

     // If selected date is in the past, use today instead
     if (selectedDateObj.getTime() < todayObj.getTime()) {
       return today;
     }
     return selectedDate;
   }, [selectedDate, today]);


  // Debug logging to identify what's causing re-renders (remove in production)
  // console.log('CalendarAgenda render:', {
  //   selectedDate,
  //   validSelectedDate,
  //   today,
  //   agendaKey
  // });

  const { items, markedDates } = useMemo(() => {
    const agenda: MyAgendaSchedule = {};
    const marks: MarkedDates = {};

    // Process registrations and organize by date
    registrations.forEach((registration) => {
      if (!registration.eventDate) return;

      // Convert eventDate to YYYY-MM-DD format for calendar - consistent parsing
      const eventDateObj = new Date(registration.eventDate);
      const eventDate = eventDateObj.toISOString().split("T")[0];

      if (!agenda[eventDate]) {
        agenda[eventDate] = [];
      }

      // Add registration to the appropriate date
      agenda[eventDate].push({
        name: registration.eventName,
        height: 80,
        day: eventDate,
        time: eventDateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });

      // Mark the date as having events
      if (!marks[eventDate]) {
        marks[eventDate] = {};
      }
      marks[eventDate] = {
        ...marks[eventDate],
        marked: true,
        dotColor: "#007bff",
      };
    });

    // Initialize marks for today and selected date
    if (!marks[today]) {
      marks[today] = {};
    }

    if (validSelectedDate && validSelectedDate !== today && !marks[validSelectedDate]) {
      marks[validSelectedDate] = {};
    }

    // Set today as selected if no specific date is selected or if today is the valid selected date
    if (!validSelectedDate || validSelectedDate === today) {
      marks[today] = {
        ...marks[today],
        selected: true,
        selectedColor: "#007bff",
      };
    }

    // Set the selected date if provided and different from today
    if (validSelectedDate && validSelectedDate !== today) {
      marks[validSelectedDate] = {
        ...marks[validSelectedDate],
        selected: true,
        selectedColor: "#007bff",
      };
    }

    return { items: agenda, markedDates: marks };
  }, [validSelectedDate, today, registrations]);

  const renderItem = useCallback((item: MyAgendaEntry) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.name}</Text>
      {item.time && <Text style={styles.time}>{item.time}</Text>}
    </View>
  ), []);

  const renderEmptyData = useCallback(() => (
    <View style={styles.empty}>
      <Text>No events scheduled</Text>
    </View>
  ), []);

  return (
    <Agenda
      items={items}
      selected={validSelectedDate}
      renderItem={renderItem}
      markedDates={markedDates}
      renderEmptyData={renderEmptyData}
      theme={{
        agendaTodayColor: "#007bff",
        selectedDayBackgroundColor: "#007bff",
        dotColor: "#007bff",
      }}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginRight: 10,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  time: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 50,
  },
});

export default CalendarAgenda;