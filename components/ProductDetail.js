import { Image, View, Text, Pressable } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { MaterialCommunityIcons as MCIcon } from '@expo/vector-icons';

import useProducts from '../hooks/useProducts';
import useCart from '../hooks/useCart'

const ProductDetail = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();

  const { productId } = route.params;
  // const productId = 1;
  const { products } = useProducts();

  const product = products.find((p) => p.id === productId);

  const { cart, addToCart, cartCount } = useCart()

  const handleAddToCart = (item_id, qty) => {
    addToCart(item_id, qty)
    console.log(item_id, qty)
  }

  if (!product) return <Text>Loading ...</Text>;

  return (
    <View
      style={{
        height: '100%',
        paddingTop: insets.top,
        backgroundColor: 'white',
      }}>
      <LinearGradient
        colors={['rgba(0,0,0,0.6)', 'rgba(0, 0, 0, 0)']}
        style={{
          position: 'absolute',
          top: insets.top,
          zIndex: 100,
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={{
            // backgroundColor: 'green',
            padding: 20,
          }}>
          <MCIcon name={'arrow-left'} size={24} style={{ color: 'white' }} />
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate('Cart')}
          style={{
            padding: 20,
            position: 'relative',
          }}>
          {
            cartCount > 0 ?
              <View
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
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
      </LinearGradient>
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          zIndex: 100,
          backgroundColor: 'white',
          width: '100%',
          padding: 12,
          paddingBottom: insets.bottom + 12,
          justifyContent: 'space-between',
          alignItems: 'center',
          alignContent: 'center',
          flexDirection: 'row',
          borderTopWidth: 1,
          borderTopColor: '#EfEfEf',
          // backgroundColor: 'blue'

          // paddingTop: 12
        }}>
        <Text
          style={{
            // backgroundColor: 'green',

            marginVertical: 'auto',
          }}>
          Halo
        </Text>
        <Pressable

          onPress={() => handleAddToCart(productId, product.qty)}
          style={{
            backgroundColor: 'green',
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 4,
            flexDirection: 'row',
            display: 'flex',
            gap: 8,
          }}>
          <MCIcon name={'plus'} size={20} style={{ color: 'white' }} />

          <Text
            style={{
              color: 'white',
              fontWeight: 'bold',
              // lineHeight: 10,
              // backgroundColor: 'purple'

            }}>
            Keranjang
          </Text>
        </Pressable>
      </View>
      <Image
        style={{ width: '100%', height: '52%', resizeMode: 'cover' }}
        source={{ uri: product.image }}
        resizeMode="cover"
      />
      <View
        style={{
          padding: 12,
        }}>
        <Text
          style={{
            fontSize: 18,
            paddingBottom: 4,
            fontWeight: 'bold',
          }}>
          Rp{product.price.toLocaleString('id-id')}
        </Text>

        <Text
          style={{
            fontSize: 16,
            marginBottom: 12
          }}>
          {product.name}
        </Text>
        <Text>{product.description}</Text>
      </View>
    </View>
  );
};

export default ProductDetail;
