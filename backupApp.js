import { StyleSheet, Text, TextInput, Button, View } from 'react-native';

import { useState } from 'react';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

const cekNama = (uname, upass) => {
  return uname.toLowerCase() === 'admin' && upass.toLowerCase() === 'admin';
};

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [isLogged, setIsLogged] = useState(true);

  const [alert, setAlert] = useState(null);

  const loginForm = () => (
    <>
      <Text style={styles.titleText}> Login </Text>
      <View style={styles.inputGroup}>
        <Text> Username </Text>
        <TextInput
          placeholder="Insert username"
          onChangeText={(newText) => setUsername(newText)}
          style={[styles.inputField, alert && styles.error]}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text> Password </Text>
        <TextInput
          placeholder="Insert password"
          onChangeText={(newText) => setPassword(newText)}
          secureTextEntry={true}
          style={[styles.inputField, alert && styles.error]}
        />
      </View>
      <Button
        onPress={() => {
          if (cekNama(username, password)) {
            setIsLogged(cekNama(username, password));
            console.log(cekNama(username, password), username, password);
            return;
          }

          setAlert('Wrong credentials!');
          setTimeout(() => {
            setAlert(null);
          }, 5000);
        }}
        title="Sign In"
      />
      {alert === null ? '' : <Text style={styles.errorText}>{alert}</Text>}
    </>
  );

  const welcomePage = () => {
    return (
      <>
        <Text>{`Welcome, ${username}`}</Text>
        <Button title="Log out" onPress={() => setIsLogged(false)} />
      </>
    );
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>{isLogged ? welcomePage() : loginForm()}</Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  card: {
    borderRadius: 8,
    padding: 16,
    margin: 12,
  },
  errorText: {
    marginTop: 8,
  },
  titleText: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 8,
  },
  inputField: {
    marginVertical: 4,
    borderColor: 'rgba(0,0,0,0.2)',
    borderRadius: 6,
    borderWidth: 1,
  },
  error: {
    borderColor: 'red',
  },
});
