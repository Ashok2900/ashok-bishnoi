/* eslint-disable react-native/no-inline-styles */
import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { scheduleStyles } from "../styles/scheduleStyles";

export const ScheduleHeader: React.FC<{ title: string }> = ({ title }) => {
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateX, {
          toValue: -200,
          duration: 5000,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [translateX]);

  return (
    <LinearGradient
      colors={['#3498db', '#2575fc']}
      style={scheduleStyles.sectionHeaderGradient}
    >
      <View style={{ overflow: 'hidden', width: '100%' }}>
        <Animated.Text
          style={[
            scheduleStyles.sectionHeader,
            { transform: [{ translateX }] },
          ]}
        >
          {title}
        </Animated.Text>
      </View>
    </LinearGradient>
  );
};
