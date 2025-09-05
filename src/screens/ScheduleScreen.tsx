import React, { useRef, useEffect, useState } from 'react';
import { View, Text, FlatList, Animated, NativeSyntheticEvent, NativeScrollEvent, LayoutChangeEvent, Image } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { scheduleStyles } from '../styles/scheduleStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRegistrationStore } from '../store/zustand/useRegistrationStore';
import { upcomingEvents, eventSchedules } from '../data/mockData';
import { ScheduleHeader } from '../components/ScheduleHeader';
import ImagePath from '../assets';

type ScheduleItemType = {
  id: string;
  title?: string;
  time?: string;
  speaker?: string;
  type: 'header' | 'item';
};

interface FadeInCardProps {
  delay: number;
  children: React.ReactNode;
}

const FadeInCard: React.FC<FadeInCardProps> = ({ children, delay }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      delay,
      useNativeDriver: true,
    }).start();

    Animated.timing(translateY, {
      toValue: 0,
      duration: 500,
      delay,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim, translateY, delay]);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
};

const ScheduleScreen: React.FC = () => {
  const flatListRef = useRef<FlatList<ScheduleItemType>>(null);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const [listHeight, setListHeight] = useState(0);

  const registrations = useRegistrationStore((state) => state.registrations);

  const registeredEvents = upcomingEvents.filter((event) =>
    registrations.some((reg) => reg.eventId === event.id)
  );

  const flatListData: ScheduleItemType[] = registeredEvents.flatMap((event, idx) => [
    { id: `header-${idx}`, type: 'header', title: `${event.title} - ${event.date}` },
    ...(eventSchedules[event.id] || []).map((item) => ({
      ...item,
      id: `event-${event.id}-${item.id}`,
      type: 'item' as const,
    })),
  ]);


  useEffect(() => {
    const interval = setInterval(() => {
      if (flatListRef.current && contentHeight > listHeight) {
        let newOffset = scrollOffset + 1;
        if (newOffset >= contentHeight - listHeight) {
          newOffset = 0;
        }
        flatListRef.current.scrollToOffset({ offset: newOffset, animated: false });
        setScrollOffset(newOffset);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [scrollOffset, contentHeight, listHeight]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollOffset(event.nativeEvent.contentOffset.y);
  };

  const handleContentSizeChange = (w: number, h: number) => setContentHeight(h);
  const handleLayout = (event: LayoutChangeEvent) => setListHeight(event.nativeEvent.layout.height);

  const renderItem = ({ item, index }: { item: ScheduleItemType; index: number }) => {
    if (item.type === 'header') {
      return (
        <ScheduleHeader title={item.title || ''} />
      );
    }

    return (
      <FadeInCard delay={index * 120}>
        <View style={scheduleStyles.card}>
          <Text style={scheduleStyles.cardTitle}>{item.title}</Text>
          <Text style={scheduleStyles.cardTime}>{item.time}</Text>
          <Text style={scheduleStyles.cardSpeaker}>{item.speaker}</Text>
        </View>
      </FadeInCard>
    );
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[globalStyles.container, globalStyles.contentContainer]}
      onLayout={handleLayout}>
      {registeredEvents.length === 0 ? (
        <FlatList
          ref={flatListRef}
          data={flatListData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={scheduleStyles.listContainer}
          onScroll={handleScroll}
          onContentSizeChange={handleContentSizeChange}
          scrollEventThrottle={16}
        />

      ) : (
        <View style={scheduleStyles.noEventView}>
          <Image source={ImagePath.noEventIcon} style={scheduleStyles.noEventIcon} />
          <Text style={{}}>You haven’t registered for any events yet.</Text>


        </View>
      )}
    </SafeAreaView>
  );
};

export default ScheduleScreen;
