import { Stack, useRouter, useSegments } from 'expo-router'
import { cloneDeep } from 'lodash'
import { useEffect } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { AuthProvider, useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import { getUserData } from '../services/userService'

const _layout = () => {
  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <MainLayout />
      </GestureHandlerRootView>
    </AuthProvider>
  )
}

const MainLayout = () => {
  const segments = useSegments();
  const {setAuth, setUserData} = useAuth();
  const router = useRouter();

  useEffect(() => {
    supabase.auth.onAuthStateChange((_event, session) => {
      console.log('session user: ', session?.user?.id);
      if (session){
        setAuth(session?.user);
        updateUserData(session?.user, session?.user?.email);
        router.replace('/home');
      }else{
        setAuth(null);
        router.replace('/welcome')
      }
    });
  }, []);

  const updateUserData = async (user, email) => {
    let res = await getUserData(user?.id);
    if (res.success) setUserData({...res.data,email})
  }
// Polyfill for Hermes (which lacks structuredClone)
if (typeof global.structuredClone === 'undefined') {
  global.structuredClone = cloneDeep;
}

  return(
    <Stack screenOptions={{headerShown: false}} />
  )

}

export default _layout