import React, { useMemo } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CalendarAgenda from "../components/CalendarAgenda";
import { useRegistrationStore } from "../store/zustand/useRegistrationStore";
import { globalStyles } from "../styles/globalStyles";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/types";

type CalendarScreenRouteProp = RouteProp<RootStackParamList, "Calendar">;

const CalendarScreen: React.FC = () => {
  const registrations = useRegistrationStore((state) => state.registrations);
  const route = useRoute<CalendarScreenRouteProp>();
  const selectedDate = route.params?.selectedDate;

  // Memoize the registrations to prevent unnecessary re-renders
  const memoizedRegistrations = useMemo(() => registrations, [registrations]);

  return (
    <SafeAreaView style={globalStyles.container}>
      <CalendarAgenda
        registrations={memoizedRegistrations}
        selectedDate={selectedDate}
      />
    </SafeAreaView>
  );
};


export default CalendarScreen;
