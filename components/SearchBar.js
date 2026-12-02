import { useSafeAreaInsets } from 'react-native-safe-area-context';

import useCart from '../hooks/useCart.js'

import { MaterialCommunityIcons as MCIcon } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native'

import { useState, useEffect } from 'react';
import { StyleSheet, View, TextInput, Pressable, Text } from 'react-native';
import useProducts from '../hooks/useProducts.js';

import { truncateText } from '../helper/utils.js';

const SearchBar = ({ search, setSearch }) => {

  const { cartCount } = useCart()
  const { products } = useProducts()

  const navigation = useNavigation()

  const [searchPlaceholder, setSearchPlaceholder] = useState(0);

  useEffect(() => {
    if (!products || products.length === 0) {
      setSearchPlaceholder(0)
      return
    }

    const interval = setInterval(() => {
      setSearchPlaceholder((prev) => (prev + 1) % products.length);
    }, 2000 + (Math.random() * 2000));

    return () => clearInterval(interval);
  }, []);

  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.navbar, {
      paddingTop: insets.top,
      backgroundColor: 'rgba(0,0,0,0)'
    }]}>
      <TextInput
        value={search}
        style={styles.inputField}
        placeholder={products.length > 0 ? `Cari ${truncateText(products[searchPlaceholder]?.name, 24)}` : 'Loading...'}
        onChangeText={(newText) => setSearch(newText)}
      />
      <Pressable
        onPress={() => navigation.navigate('Cart')}
        style={{
          // backgroundColor: 'magenta',
          position: 'relative',
          padding: 8
        }}
      // onPress={() => navigation.navigate('Detail', {productId: id})}>

      >
        {
          cartCount > 0 ?
            <View
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                zIndex: 100,
                minWidth: 18,
                maxWidth: 24,
                height: 16,
                paddingHorizontal: 2,
                borderRadius: 8,
                backgroundColor: 'red',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  color: 'white',
                  fontSize: 10,
                  lineHeight: 16,
                  textAlign: 'center',
                  includeFontPadding: false,
                  textAlignVertical: 'center',
                }}>
                {cartCount > 99 ? '99+' : cartCount}
              </Text>
            </View>
            : ''}
        <MCIcon name={'cart-outline'} size={22} style={{ color: 'white' }} />

      </Pressable>

    </View>
  )
};

// SEARCH BUTTON
// <Pressable
//   style={styles.searchButton}
//   onPress={() => setSearch(textSearch)}>
//   <Text style={{ color: 'white' }}>Search</Text>
// </Pressable>

const styles = StyleSheet.create({
  navbar: {
    // borderBottomWidth: 1,
    // borderBottomColor: '#EfEfEf',
    backgroundColor: '#e46249',

    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingBottom: 4,
    paddingHorizontal: 12,
    gap: 8,
  },
  inputField: {
    flex: 8,
    backgroundColor: '#ffffff',
    marginVertical: 4,
    // borderColor: 'rgba(0,0,0,0.2)',
    borderStyle: 'none',
    borderRadius: 4,
    // borderWidth: 1,
    paddingHorizontal: 12,
  },
  searchButton: {
    backgroundColor: 'blue',
    flex: 2,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
});

export default SearchBar;
