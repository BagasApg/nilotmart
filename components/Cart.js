import { useState } from 'react';
import { View, Pressable, Text, FlatList, Image } from 'react-native';
import { useWindowDimensions } from 'react-native';

import { MaterialCommunityIcons as MCIcon } from '@expo/vector-icons';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import useCart from '../hooks/useCart';
import useProducts from '../hooks/useProducts';

import { truncateText } from '../helper/utils'

const Cart = ({ navigation }) => {
  const { height } = useWindowDimensions();

  const { products } = useProducts();
  const { cart, addToCart, editQty, deleteItem, reload } = useCart();

  // console.log(products.find(p => p.id === cart[0].productId).price * cart[0].qty)
  const subtotal = cart.reduce((sum, item) => sum + products.find(p => p.id === item.productId)?.price * item.qty, 0)
  // const subTotal = cart.reduce((sum, item) => sum + item.qty, 0)

  console.log(subtotal)
  const insets = useSafeAreaInsets();


  const handleDelete = async (id) => {
    console.log('deleting', id);
    deleteItem(id);
  };

  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await reload();
    } catch (e) {
      console.log(e.message);
    } finally {
      setRefreshing(false);
    }
  };

  const CartItem = (item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return null;

    return (
      <View
        style={{
          backgroundColor: 'white',
          padding: 16,
          marginBottom: 8,
          borderRadius: 12,
        }}>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              width: '30%',
              marginRight: 12,
              //  backgroundColor: 'blue'
            }}>
            <Image
              style={{ width: '100%', aspectRatio: 1, borderRadius: 4 }}
              source={{ uri: product.image }}
            />
          </View>

          <View
            style={{
              // backgroundColor: 'red',
              display: 'flex',
              flex: 1,
              justifyContent: 'space-between',
            }}>
            <View
              style={{
                // backgroundColor: 'yellow',
                flexDirection: 'row',
                gap: 24,
                justifyContent: 'space-between',
              }}>
              <Text style={{
                flex: 1
              }}>{truncateText(product.name, 48)}</Text>
              <Pressable
                onPress={() => handleDelete(item.productId)}
                style={{
                  // backgroundColor: 'green',
                  padding: 4,
                }}>
                <MCIcon
                  name={'trash-can-outline'}
                  size={18}
                  style={{ color: 'red' }}

                />
              </Pressable>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  color: 'red',
                  fontWeight: 'bold',
                }}>
                Rp{(product.price * item.qty).toLocaleString('id-id')}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Pressable
                  // onPress={() => console.log(item.productId, item.qty -1)}
                  onPress={() => editQty(item.productId, item.qty - 1)}
                  style={
                    {
                      // backgroundColor: 'red'
                    }
                  }>
                  <MCIcon
                    name={'minus'}
                    size={24}
                    style={{ color: '#e46249' }}
                  />
                </Pressable>

                <Text
                  style={{
                    paddingHorizontal: 12,
                  }}>
                  {item.qty}
                </Text>
                <Pressable
                  onPress={() => editQty(item.productId, item.qty + 1)}>
                  <MCIcon
                    name={'plus'}
                    size={24}
                    style={{ color: '#e46249' }}
                  />
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const SubtotalPanel = () => {

    if (subtotal <= 0) return null

    return (
      <View
        style={{
          position: 'absolute',
          flex: 1,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          bottom: 0,
          width: '100%',
          paddingVertical: 12,
          paddingHorizontal: 16,

          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#EfEfEf',
        }}
      >
        <View>
          <Text
            style={{
              fontSize: 12,
              fontWeight: 'bold',
              color: '#a3a3a3'
            }}>
            Subtotal
          </Text>
          <Text style={{
            fontSize: 18
          }}>
            Rp{subtotal.toLocaleString('id-id')}
          </Text>
        </View>
        <View>
          <Pressable style={{
            backgroundColor: '#79B4CE',
            paddingVertical: 8,
            paddingHorizontal: 24,
            color: 'white'
          }}>
            <Text style={{
              // color: 'white'
            }}>
              Checkout
            </Text>

          </Pressable>
        </View>

      </View >
    )
  }

  return (
    <View
      style={{
        height: '100%',
        paddingTop: insets.top,
        backgroundColor: '#ecf0f1',
      }}>
      <View
        style={{
          borderBottomWidth: 1,
          borderBottomColor: '#EfEfEf',

          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'white',
          gap: 4,
        }}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={{
            // backgroundColor: 'green',
            padding: 16,
          }}>
          <MCIcon name={'arrow-left'} size={24} style={{ color: '#78b4ce' }} />
        </Pressable>
        <Text
          style={{
            fontSize: 20,
            color: 'black',
            // backgroundColor: 'blue'
          }}>
          Keranjang
        </Text>
      </View>
      <View
        style={{
          padding: 12,
        }}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={cart}
          renderItem={({ item }) => <CartItem {...item} />}
          refreshing={refreshing}
          onRefresh={onRefresh}
          style={{
            // backgroundColor: 'yellow',

            minHeight: height * 0.7,

          }}
          ListEmptyComponent={
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text>Keranjangmu kosong!</Text>
            </View>
          }
        />
      </View>
      <SubtotalPanel>
      </SubtotalPanel>
    </View>
  );
};

export default Cart
