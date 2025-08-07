import { View, Text, Image, TextInput } from 'react-native';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import SignUpp from '../assets/images/react-logo.png';


const SignUp = () => {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const usernameValue = username;
    const emailValue = email;
    const passwordValue = password;

    console.log('Username:', username);
    console.log('Email:', email);
    console.log('Password', password);
    router.push("/home")
  };

  return (
    <View className="flex-1 justify-center items-center bg-yellow-100 p-6">
      <Image source={SignUpp} className="w-full h-40" resizeMode="contain" />
      <Text className="text-2xl font-bold text-gray-800 mb-6">Sign Up</Text>

      <TextInput
        placeholder="Username"
        className="border border-gray-300 rounded-md p-3 w-full mb-4 bg-white"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        placeholder="Email"
        className="border border-gray-300 rounded-md p-3 w-full mb-4 bg-white"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        value={password}
        className="border border-gray-300 rounded-md p-3 w-full mb-4 bg-white"
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        className="bg-yellow-500 rounded-md p-3 w-full items-center"
        onPress={submit}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold">Sign Up</Text>}
      </TouchableOpacity>

      <Text className="text-gray-600 mt-4">
        Already have an account?
        <Text className="text-yellow-500 font-semibold" onPress={() => router.push('/signIn')}>
          {' '}Sign In
        </Text>
      </Text>
    </View>
  );
};

export default SignUp;
