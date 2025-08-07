import React, { useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { Link, useRouter } from 'expo-router';
import SignInn from '../assets/images/react-logo.png';

const SignIn = () => {
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = () => {
    setLoading(true);
    
    console.log("Email:", email);
    console.log("Password:", password);
    
    // Add login logic here
    router.push("/home")
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <View className="flex-1 justify-center items-center bg-yellow-100 p-6">
      <Image source={SignInn} className="w-full h-40" resizeMode="contain" />
      <Text className="text-2xl font-bold text-gray-800 mb-6">Sign In</Text>
      <TextInput
        ref={emailRef}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        className="border border-gray-300 rounded-md p-3 w-full mb-4 bg-white"
        keyboardType="email-address"
      />
      <TextInput
        ref={passwordRef}
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        className="border border-gray-300 rounded-md p-3 w-full mb-4 bg-white"
        secureTextEntry
      />
      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        className="bg-yellow-500 rounded-md p-3 w-full items-center"
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold">Log In</Text>}
      </TouchableOpacity>
      
      <Text className="text-gray-600 mt-4">
        Don't have an account?
        <Text className="text-yellow-500 font-semibold" onPress={() => router.push("/signUp")}>
          {" "}Sign Up
        </Text>
      </Text>
    </View>
  );
};

export default SignIn;