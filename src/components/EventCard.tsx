import React from 'react';
import {  Text, Image, TouchableOpacity, StyleSheet, View } from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const EventCard = ({ event, style,onPress }:any) => {
  return (
    <TouchableOpacity style={[globalStyles.card, style]} onPress={onPress}>
      <Image 
        source={event.image} 
        style={styles.imageStyle} 
      />
      <View style={styles.viewStyle}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{event.date}</Text>
      <Text style={styles.time}>{event.time}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
 viewStyle:{paddingHorizontal:10},
 imageStyle:{ width: '100%', height: 120, marginBottom: 12,resizeMode:'stretch'},
 title:{ fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
 date:{ color: colors.lightText, fontSize: 14, marginBottom: 4 },
 time:{ color: colors.lightText, fontSize: 12,paddingBottom:10 }
})
export default EventCard;