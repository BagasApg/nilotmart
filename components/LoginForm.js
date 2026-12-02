import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  KeyboardAvoidingView,
} from 'react-native';

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useState } from 'react';
import { useEffect } from 'react';

import loginService from '../services/login';
import cartService from '../services/cart.js'
import { useAuth } from '../helper/AuthContext';

const LoginForm = ({ alert, setAlert }) => {
  const cekNama = (uname, upass) => {
    return uname === 'nilou' && upass === 'admin';
  };

  const [isLoading, setIsLoading] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { setUser } = useAuth()

  const insets = useSafeAreaInsets();


  const handleLogin = async () => {
    // if (cekNama(username, password)) {
    //   setUser(username);
    //
    //   setUsername('');
    //   setPassword('');
    // }

    // IF USING webservice
    setIsLoading(true);

    try {
      const user = await loginService.login({ username, password });
      // console.log('dari fe', user);

      if (!user.success) {
        setAlert('Username atau password salah!');
        setPassword('');
        setTimeout(() => {
          setAlert(null);
        }, 5000);

        return;
      }
      console.log('logged in!', user);

      cartService.setToken(user.token)
      setUser(user);
      setUsername('');

      setPassword('');
    } catch (error) {
      console.log(error.message)
      setAlert(error.message);
      setPassword('');
      setTimeout(() => {
        setAlert(null);
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.keyboardAvoiding}
      enableOnAndroid={true}
      keyboardShouldPersistTaps="handled">
      <View
        style={[
          styles.loginPage,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom },
        ]}>
        <View>
          <Text style={styles.titleText}>Login</Text>
          <Text style={styles.subtitleText}>Masuk euy to start 👋</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Username</Text>
            <TextInput
              placeholder="Insert username"
              value={username}
              onChangeText={(newText) => setUsername(newText)}
              style={[styles.inputField, alert && styles.error]}
            />
            {alert === null ? (
              ''
            ) : (
              <Text style={styles.errorText}>{alert}</Text>
            )}
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              placeholder="Insert password"
              value={password}
              onChangeText={(newText) => setPassword(newText)}
              secureTextEntry={true}
              onSubmitEditing={handleLogin}
              style={[styles.inputField, alert && styles.error]}
            />
            {alert === null ? (
              ''
            ) : (
              <Text style={styles.errorText}>{alert}</Text>
            )}
          </View>
        </View>
        <View>
          <Pressable
            style={[
              styles.btn,
              isLoading ? { backgroundColor: '#246d8d' } : '',
            ]}
            onPress={handleLogin}
            title="Sign In"
            disabled={isLoading}>
            <Text style={styles.btnText}>
              {isLoading ? 'Working on...' : 'SIGN IN'}
            </Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  loginPage: {
    backgroundColor: 'white',
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  btn: {
    backgroundColor: '#246d8d',
    paddingVertical: 12,
    borderRadius: 100,
    marginBottom: 4,
  },
  btnText: { textAlign: 'center', color: 'white' },

  errorText: {
    fontSize: 12,
    marginTop: 6,
    color: 'red',
  },
  titleText: {
    fontWeight: 'bold',
    fontSize: 28,
    marginBottom: 12,
  },
  subtitleText: {
    fontSize: 14,
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 8,
  },
  inputField: {
    marginVertical: 4,
    borderColor: 'rgba(0,0,0,0.2)',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  error: {
    borderColor: 'red',
    borderWidth: 2,
  },
  keyboardAvoiding: {
    flexGrow: 1,
  },
});

export default LoginForm;
