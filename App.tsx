import {
  SafeAreaViewBase,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';

function App() {
  return (
    <SafeAreaView>
      <View>
      <HomeScreen/>
      </View>
    </SafeAreaView>
  );
}

export default App;
