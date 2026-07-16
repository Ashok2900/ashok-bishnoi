import React, { useState, useRef, useEffect, useImperativeHandle, forwardRef, useMemo } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Dimensions,
    Animated,
    Platform
} from 'react-native';
import { Calendar } from 'lucide-react-native';
import { Event as AppEvent } from '../types';

const { width: screenWidth } = Dimensions.get('window');
const CARD_WIDTH = screenWidth * 0.85;
const SPACER = (screenWidth - CARD_WIDTH) / 2;

interface EventCarouselProps {
    events: AppEvent[];
    onEventPress: (event: AppEvent) => void;
    onSkipPress?: () => void;
    onCalendarPress?: (event: AppEvent) => void;
}

const themeColors = ['#d6ecfa', '#ffeaa7', '#dff6e3'];

interface EventCarouselHandle {
    skipToNext: () => void;
}

const EventCarousel = forwardRef<EventCarouselHandle, EventCarouselProps>(
    ({ events, onEventPress, onSkipPress, onCalendarPress }, ref) => {

        const [currentIndex, setCurrentIndex] = useState(0);
        const scrollX = useRef(new Animated.Value(0)).current;
        const flatListRef = useRef<FlatList>(null);
        const intervalRef = useRef<number | null>(null);

        useImperativeHandle(ref, () => ({
            skipToNext: () => {
                if (!events.length) return;
                let nextIndex = (currentIndex + 1) % events.length;
                setCurrentIndex(nextIndex);

                // Add error handling for scrollToIndex
                if (flatListRef.current) {
                    try {
                        flatListRef.current.scrollToIndex({
                            index: nextIndex + 1,
                            animated: true,
                        });
                    } catch (error) {
                        console.warn('Failed to scroll to index in skipToNext:', error);
                    }
                }

                if (onSkipPress) onSkipPress();
            },
        }));

        const leftSpacer = { id: 'spacer-left', spacer: true };
        const rightSpacer = { id: 'spacer-right', spacer: true };
        const dataWithSpacers = [
            leftSpacer,
            ...events.map((e, i) => ({
                ...e,
                color: themeColors[i % themeColors.length],
            })),
            rightSpacer,
        ];

        useEffect(() => {
            startAutoSlide();
            return () => stopAutoSlide();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [currentIndex]);

        const startAutoSlide = () => {
            stopAutoSlide();
            intervalRef.current = setInterval(() => {
                let nextIndex = (currentIndex + 1) % events.length;
                setCurrentIndex(nextIndex);

                // Add null check and error handling for scrollToIndex
                if (flatListRef.current) {
                    try {
                        flatListRef.current.scrollToIndex({
                            index: nextIndex + 1,
                            animated: true,
                        });
                    } catch (error) {
                        console.warn('Failed to scroll to index:', error);
                    }
                }
            }, 2000);
        };

        const stopAutoSlide = () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };

        const formatTitle = useMemo(() => (title: string) => {
            return title
                .split(' ')
                .map((word, idx) => ((idx + 1) % 2 === 0 ? word + '\n' : word))
                .join(' ');
        }, []);

        const renderItem = ({ item, index }: { item: any; index: number }) => {
            if (item.spacer) {
                return <View style={{ width: SPACER }} />;
            }

            const inputRange = [
                (index - 2) * CARD_WIDTH,
                (index - 1) * CARD_WIDTH,
                index * CARD_WIDTH,
            ];

            const scale = scrollX.interpolate({
                inputRange,
                outputRange: [0.92, 1, 0.92],
                extrapolate: 'clamp',
            });

            const opacity = scrollX.interpolate({
                inputRange,
                outputRange: [0.7, 1, 0.7],
                extrapolate: 'clamp',
            });

            return (
                <Animated.View
                    style={[
                        styles.cardContainer,
                        {
                            transform: [{ scale }],
                            opacity
                        }
                    ]}
                >
                    <View style={[styles.card, { backgroundColor: item.color }]}>
                        <TouchableOpacity
                            style={styles.calendarPill}
                            onPress={() => {
                                console.log('Calendar button pressed for event:', item.title);
                                if (onCalendarPress) {
                                    onCalendarPress(item);
                                }
                            }}
                            activeOpacity={0.7}

                        >
                            <Calendar size={14} color="#000" />
                            <Text style={styles.dateText}>{item.date}</Text>
                        </TouchableOpacity>

                        <View style={styles.featuredEventContent}>
                            <Text style={styles.subtitle}>{formatTitle(item.title)}</Text>

                            <View style={styles.buttonRow}>
                                <TouchableOpacity onPress={onSkipPress}>
                                    <Text style={styles.skipButtonText}>Skip</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.letsButton}
                                    onPress={() => onEventPress(item)}
                                >
                                    <Text style={styles.letsButtonText}>Let’s go!</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Animated.View>
            );
        };

        return (
            <View style={styles.container}>
                <FlatList
                    ref={flatListRef}
                    data={dataWithSpacers}
                    renderItem={renderItem}
                    keyExtractor={(item) =>
                        item.spacer ? item.id : `event-${item.id}`
                    }
                    horizontal
                    pagingEnabled
                    snapToInterval={CARD_WIDTH}
                    decelerationRate="fast"
                    showsHorizontalScrollIndicator={false}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: false }
                    )}
                    onMomentumScrollEnd={(e) => {
                        const contentOffset = e.nativeEvent.contentOffset.x;
                        const index = Math.round(contentOffset / CARD_WIDTH);
                        setCurrentIndex(index - 1);
                        startAutoSlide();
                    }}
                    scrollEventThrottle={16}
                />
            </View>
        );
    });

const styles = StyleSheet.create({
    container: {
        // marginVertical: 20,
    },
    cardContainer: {
        width: CARD_WIDTH,
    },
    card: {
        borderRadius: 20,
        paddingVertical: 20,
        paddingHorizontal: 16,
        ...Platform.select({
            ios: {
                shadowColor: '#6c4dff',
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
            },
            android: {
                elevation: 6,
                shadowColor: '#6c4dff',
            },
        }),
    },
    calendarPill: {
        // position: 'absolute',
        // top: 16,
        // right: 16,
        flexDirection: 'row',
        width: '40%',
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingVertical: 8,
        justifyContent: 'center',
        alignSelf: 'flex-end',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 6,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    dateText: {
        marginLeft: 6,
        fontSize: 12,
        fontWeight: '600',
        color: '#000',
    },
    featuredEventContent: {},
    subtitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#2d2d2d',
        lineHeight: 22,
        marginBottom: 16,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    skipButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    letsButton: {
        backgroundColor: '#000',
        borderRadius: 20,
        paddingHorizontal: 18,
        paddingVertical: 10,
    },
    letsButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
});

export default EventCarousel;
