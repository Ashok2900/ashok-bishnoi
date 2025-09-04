// src/components/SpeakerCard.tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Speaker } from '../types';
import { globalStyles } from '../styles/globalStyles';
import { SpeakersStyles } from '../styles/speakerStyles';


interface SpeakerCardProps {
  speaker: Speaker;
  style?: object;
  onPress?: () => void;
}

const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker, style, onPress }:any) => {
  return (
    <TouchableOpacity 
      style={[globalStyles.card, SpeakersStyles.speakerContainer, style]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image 
        source={speaker.image} 
        style={SpeakersStyles.speakerImage} 
      />
      <View style={SpeakersStyles.speakerInfo}>
        <Text style={SpeakersStyles.name}>{speaker.name}</Text>
        <Text style={SpeakersStyles.title}>{speaker.title}</Text>
        <Text style={SpeakersStyles.bio} numberOfLines={2}>{speaker.bio}</Text>
      </View>
    </TouchableOpacity>
  );
};


export default SpeakerCard;