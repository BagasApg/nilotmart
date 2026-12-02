import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View, StyleSheet, Image } from 'react-native';

import { useNavigation } from '@react-navigation/native'

import { MaterialCommunityIcons as MCIcon } from '@expo/vector-icons';

import { BASE_URL } from '../config';

import { useAuth } from '../helper/AuthContext.js'

const Profile = () => {
  const insets = useSafeAreaInsets();

  const { user, setUser } = useAuth()
  const navigation = useNavigation()

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        // backgroundColor: 'blue',
        paddingTop: insets.top,
      }}>
      <View style={styles.main}>
        <View style={styles.profile}>
          <Image
            style={styles.profilePicture}
            source={{ uri: `${BASE_URL}/images/pfps/${user.avatar}` }}
          />
          <View style={styles.profileRight}>
            <Text style={styles.profileName}>{user.name}</Text>
          </View>
        </View>
        <View style={styles.settings}>
          <View style={styles.buttonGroup}>
            <Text style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
              fontWeight: 'bold',
              fontSize: 14
            }}>Transaksi</Text>
            <View style={styles.buttonGroupButtons}>
              <Pressable style={styles.rectangleButton}
                onPress={() => navigation.navigate('Cart')}
              >
                <MCIcon
                  name='cart-outline'
                  size={24}
                ></MCIcon>
                <Text style={styles.rectangleButtonText}>Keranjang</Text>
              </Pressable>
              <Pressable style={styles.rectangleButton}>
                <MCIcon
                  name='package-variant-closed'
                  size={24}
                ></MCIcon>
                <Text style={styles.rectangleButtonText}>Diproses</Text>
              </Pressable>
              <Pressable style={styles.rectangleButton}>
                <MCIcon
                  name='truck-fast-outline'
                  size={24}
                ></MCIcon>
                <Text style={styles.rectangleButtonText}>Dikirim</Text>
              </Pressable>
              <Pressable style={styles.rectangleButton}>
                <MCIcon
                  name='check-circle-outline'
                  size={24}
                ></MCIcon>
                <Text style={styles.rectangleButtonText}>Selesai</Text>
              </Pressable>
            </View>
          </View>
          <Pressable onPress={() => setUser(null)} style={styles.settingsButton}>
            <Text style={[styles.settingsButtonText, { color: 'red' }]}>Log out</Text>
          </Pressable>
        </View>
      </View>
    </View >
  );
};

const styles = StyleSheet.create({
  main: {
    // backgroundColor: 'blue',
    flex: 1,
    padding: 8,
  },
  profile: {
    // backgroundColor: 'red',
    padding: 8,
    flexDirection: 'row',
    gap: 16,
  },
  profileRight: {
    flex: 1,
    justifyContent: 'center',
  },
  profilePicture: {
    borderRadius: 1000,
    width: 64,
    height: 64,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  settings: {
    paddingVertical: 16,
    // backgroundColor: 'yellow',
    flex: 1,
    gap: 12
  },
  settingsButton: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  settingsButtonText: {
    fontSize: 16,
  },
  buttonGroup: {
    backgroundColor: 'white',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  buttonGroupButtons: {
    flexDirection: 'row',
    gap: 6
  },
  rectangleButton: {
    flex: 1,
    gap: 4,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'red',
    padding: 8,
  },
  rectangleButtonText: {
    textAlign: 'center',
    fontSize: 12
  }
});

export default Profile;
