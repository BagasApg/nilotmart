import { useNavigation } from '@react-navigation/native';

import { StyleSheet, View, Image, Text, Pressable } from 'react-native';

const ProductCard = ({ item }) => {
  const navigation = useNavigation();

  const { id, name, image, price } = item;
  // console.log(image)
  return (
    <Pressable
      style={styles.product}
      onPress={() => navigation.navigate('Detail', { productId: id })}>
      <View style={styles.card}>
        <View style={styles.imageWrapper}>
          <Image
            style={styles.productImage}
            source={{ uri: image }}
            resizeMode="cover"
          />
        </View>
        <View style={styles.productDetails}>
          <Text style={styles.productName}>{name}</Text>
          <Text style={styles.productPrice}>
            <Text style={{ fontSize: 12 }}>Rp</Text>
            {price.toLocaleString('id-id')}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  product: {
    width: '49%',
    marginBottom: 8,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1,
  },
  productDetails: {
    padding: 8,
  },
  productName: {
    fontWeight: 500,
    fontSize: 12,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    // color: '#b30000',
    fontWeight: 'bold',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
});

export default ProductCard;
