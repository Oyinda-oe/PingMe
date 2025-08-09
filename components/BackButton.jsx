import { Pressable, StyleSheet, Text, View } from 'react-native'
import AntDesign from '@expo/vector-icons/AntDesign';
import { theme } from '../constants/theme';
import React from 'react'

const BackButton = ({size=24, router}) => {
  return (
   <Pressable onPress={() => router.back()} style={styles.button}>
    <AntDesign name="arrowleft" size={size} color="black" />
   </Pressable>
  )
}

export default BackButton
const styles = StyleSheet.create({
    button: {
        padding: 5,
        alignSelf: 'flex-start',
        borderRadius: theme.radius.sm,
        backgroundColor: 'grey',
    },
})