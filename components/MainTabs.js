import { NavigationContainer } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Pressable, Text } from 'react-native';

import SearchBar from './SearchBar';
import Products from './Products';
import Cart from './Cart';
import ProductDetail from './ProductDetail';
import TabBar from './TabBar';
import Profile from './Profile';

import { AuthContextProvider, useAuth } from '../helper/AuthContext';
import { ProductContextProvider } from '../helper/ProductContext';
import { CartContextProvider } from '../helper/CartContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {

  const { user, setUser } = useAuth()

  return (
    <>
      <ProductContextProvider>
        <CartContextProvider>
          <NavigationContainer>
            <Stack.Navigator
              // initialRouteName="Cart"
              // initialRouteName="Detail"
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
              }}
            // options={{ animation: 'simple_push' }}
            >
              <Stack.Screen name="Tabs">
                {() => (
                  <Tab.Navigator
                    screenOptions={{ headerShown: false, animation: 'shift' }}
                    tabBar={(props) => <TabBar {...props} />}>
                    <Tab.Screen name="Products" component={Products} />
                    <Tab.Screen name="Profile">
                      {(props) => (
                        <Profile {...props} user={user} setUser={setUser} />
                      )}
                    </Tab.Screen>
                  </Tab.Navigator>
                )}
              </Stack.Screen>
              <Stack.Screen name="Detail">
                {(props) => <ProductDetail {...props} />}
              </Stack.Screen>
              <Stack.Screen name="Cart">
                {(props) => <Cart {...props} />}
              </Stack.Screen>
            </Stack.Navigator>
          </NavigationContainer>
        </CartContextProvider>
      </ProductContextProvider>
    </>
  );
};

export default MainTabs;
