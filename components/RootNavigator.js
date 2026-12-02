import { Platform, StyleSheet, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useState } from 'react';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack (file gw jir)
import Welcome from './Welcome';
import LoginForm from './LoginForm';
import MainTabs from './MainTabs';
import { AuthContextProvider, useAuth } from '../helper/AuthContext';

export default function RootNavigator() {
  const [alert, setAlert] = useState(null);

  const { user } = useAuth()

  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {user && <MainTabs />}
      {!user && <LoginForm alert={alert} setAlert={setAlert} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
