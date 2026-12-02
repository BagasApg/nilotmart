import { useState } from 'react';

import SearchBar from './SearchBar'
import TabBar from './TabBar'
import Product from './ProductCard'
import useProducts from '../hooks/useProducts'

import {
  StyleSheet,
  FlatList,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient'

import { useAuth } from '../helper/AuthContext';


const Products = () => {
  const [search, setSearch] = useState('');

  const { products } = useProducts()

  const productsToShow = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <LinearGradient style={styles.home}
      colors={['rgba(121, 180, 206, 1)','rgba(121, 180, 206, 0.5)','rgba(121, 180, 206, 0)', 'rgba(121, 180, 206, 0)', 'rgba(121, 180, 206, 0)']}
    >
      <SearchBar search={search} setSearch={setSearch} products={products} />

      <View style={{ flex: 1 }}>
        <FlatList
          style={styles.products}
          showsVerticalScrollIndicator={false}
          data={productsToShow}
          renderItem={({ item }) => <Product item={item} />}
          numColumns={2}
          columnWrapperStyle={styles.productColumn}
          contentContainerStyle={{ paddingTop: 8 }}
        />
      </View>
    </LinearGradient>
  );
};



const styles = StyleSheet.create({
  home: {
    flex: 1,
    // backgroundImage: 'linear-gradient(to bottom, rgba(121, 180, 206, 1), rgba(121, 180, 206, 0))'
    // backgroundColor: 'blue'
  },
  products: {
    flex: 1,
    // backgroundColor: 'blue',
    paddingHorizontal: 8,
    // paddingVertical: 8,
  },

  productColumn: {
    justifyContent: 'space-between',
  },
});

export default Products;
