import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppRouter } from './routes/routes';

export default function App() {
  useFonts({
    Lobster: require('./assets/fonts/Lobster-Regular.ttf'),
    Montserrat: require('./assets/fonts/Montserrat-Regular.ttf'),
    MontserratMedium: require('./assets/fonts/Montserrat-Medium.ttf'),
    MontserratSemiBold: require('./assets/fonts/Montserrat-SemiBold.ttf'),
    MontserratBold: require('./assets/fonts/Montserrat-Bold.ttf'),
  });

  return (
    <SafeAreaProvider>
      <AppRouter />
    </SafeAreaProvider>
  );
}
