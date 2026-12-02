import { StyleSheet, Text, TextInput, Button, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

const cekNama = (uname, upass) => {
  return uname.toLowerCase() === 'admin' && upass.toLowerCase() === 'admin';
};

export default function App() {
  let username = '';
  let password = '';

  let greeting = ''

  return (
    <View style={styles.container}>
        <Card style={styles.card}>
          <Text style={styles.titleText}>Login</Text>

          <View style={styles.inputGroup}>
            <Text>Username</Text>
            <TextInput style={styles.inputField} placeholder={'bagasap'} />
          </View>
          <View style={styles.inputGroup}>
            <Text>Password</Text>
            <TextInput style={styles.inputField} placeholder={'***'} />
          </View>

          <Button 
            title="Sign In" 
            onPress={() => {
              console.log('pressed!',greeting)
              if(username === 'admin' && password === 'admin'){
                greeting = 'Welcome, admin!' 
              } else {
                greeting = 'who tf?'
              }
            }}
          />

          <Text>{greeting}</Text>

      </Card>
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