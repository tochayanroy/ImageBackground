import React from 'react'
import { Button, ImageBackground, StyleSheet, Text } from 'react-native'

const index = () => {
  return (
    <ImageBackground source={{uri:"https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?cs=srgb&dl=pexels-bertellifotografia-799443.jpg&fm=jpg"}} style={{flex:1}}>
      <Text>index</Text>
      <Button title='Press Me' color='red'></Button>
      <Text>index</Text>
      <Button title='Press Me' color='red'></Button>
      <Text>index</Text>
      <Button title='Press Me' color='red'></Button>
      <Text>index</Text>
      <Button title='Press Me' color='red'></Button>
      <Text>index</Text>
      <Button title='Press Me' color='red'></Button>
      <Text>index</Text>
      <Button title='Press Me' color='red'></Button>

    </ImageBackground>
  )
}

export default index

const styles = StyleSheet.create({})