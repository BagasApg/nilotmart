import RootNavigator from './components/RootNavigator';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { StyleSheet } from 'react-native';

import { AuthContextProvider } from './helper/AuthContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthContextProvider>
        <RootNavigator />
      </AuthContextProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
