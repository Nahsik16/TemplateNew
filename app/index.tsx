import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'

const StartPage = () => {
  return (
    <View className='flex-1 justify-center items-center'>
      <ActivityIndicator size='large' color="gray" />
      <Text className='text-3xl text-center'>Loading</Text>
    </View>
  )
}

export default StartPage