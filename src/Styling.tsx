import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import style from './style/style'

const Styling = () => {
  return (
    <View>
      <Text style={{ color: 'red', fontSize: 20 }}>Inline Styling</Text>
      
      
      <Text style={styles.text}>Internal Styling</Text>
      
      <Text style={style.text}>External Styling</Text>
    </View>
  )
}



const styles=StyleSheet.create({
  text:{
    marginVertical:10,
    color:'blue',
    fontSize:20
  }
})
export default Styling
