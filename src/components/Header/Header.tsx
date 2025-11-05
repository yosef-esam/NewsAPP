import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';
import style from './styles';
export default function Header() {
  return (
    <View style={style.container}>
      <Image
        style={style.title}
        source={require('../../assets/images/Depth 3, Frame 0.png')}
      />
      <Text style={style.title}>MK News</Text>
      <Image
        style={style.img}
        source={require('../../assets/images/Depth 4, Frame 0 (1).png')}
      />
    </View>
  );
}
