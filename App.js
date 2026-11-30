import React, { useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import RootNavigator from './src/navigation/RootNavigator';
import { View } from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = Font.useFonts({
    'Plus Jakarta Sans': 'https://fonts.gstatic.com/s/plusjakartasans/v8/L0xPDFytE3JZ8m0n7W63E6XCs_AEuScaXEnO_pY.woff2',
    'Lora': 'https://fonts.gstatic.com/s/lora/v32/0QI6MX1D_Zu3mWbV1QvS.woff2',
    'Public Sans': 'https://fonts.gstatic.com/s/publicsans/v15/ijw675T9Wfy6_907DymqP9yD.woff2',
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <StatusBar style="light" />
      <RootNavigator />
    </View>
  );
}
