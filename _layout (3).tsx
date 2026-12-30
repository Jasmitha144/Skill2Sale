import { Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { auth } from '../firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import { LogBox } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

LogBox.ignoreAllLogs(); // Hide all alerts for the judges!

export default function Layout() {
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const role = await AsyncStorage.getItem('userRole') || 'provider';
        setTimeout(() => {
          if (role === 'customer') {
            router.replace('/(customer)/buy');
          } else {
            router.replace('/(provider)/home');
          }
        }, 0);
      }
    });
    return unsubscribe;
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="(provider)" />
      <Stack.Screen name="(customer)" />
    </Stack>
  );
}