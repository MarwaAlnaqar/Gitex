import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../providers/AuthProvider';
import { DDA_ARABIC_FONT, DDA_ENGLISH_FONT } from '../theme/fonts';

export default function RootLayout() {
  const [fontsLoaded] = useFonts([
    {
      fontFamily: DDA_ENGLISH_FONT,
      fontDefinitions: [
        { path: require('../../assets/fonts/DDA FONTS/English/Gotham/Gotham-Book.ttf'), weight: '400' },
        { path: require('../../assets/fonts/DDA FONTS/English/Gotham/Gotham Medium Regular.ttf'), weight: '500' },
        { path: require('../../assets/fonts/DDA FONTS/English/Gotham/Gotham-Bold.otf'), weight: '700' },
        { path: require('../../assets/fonts/DDA FONTS/English/Gotham/Gotham-Black.otf'), weight: '900' },
      ],
    },
    {
      fontFamily: DDA_ARABIC_FONT,
      fontDefinitions: [
        { path: require('../../assets/fonts/DDA FONTS/Arabic/GE_SS Arabic/GE_SS_Two_Light.otf'), weight: '300' },
        { path: require('../../assets/fonts/DDA FONTS/Arabic/GE_SS Arabic/GE_SS_Two_Medium.otf'), weight: '500' },
        { path: require('../../assets/fonts/DDA FONTS/Arabic/GE_SS Arabic/GE_SS_Two_Bold.otf'), weight: '700' },
      ],
    },
  ]);

  if (!fontsLoaded) return null;

  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#07111f' },
          animation: 'fade',
        }}
      />
    </AuthProvider>
  );
}
