import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaterialCommunityIcons as MCIcon } from '@expo/vector-icons';

import { StyleSheet, View, Pressable } from 'react-native';

const TabBar = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();

  const icons = {
    
    Products: 'home',
    Profile: 'account',
  };

  return (
    <View style={[styles.tabBar, { paddingBottom: insets.bottom }]}>
      <View style={styles.tabBarItems}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          return (
            <Pressable
              key={route.key}
              style={styles.tabBarItem}
              onPress={() => navigation.navigate(route.name)}>
              <MCIcon
                name={icons[route.name] + (isFocused ? '' : '-outline')}
                color={isFocused ? '#78b4ce' : ''}
                size={24}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    borderTopColor: '#EfEfEf',
    backgroundColor: 'white',
  },
  tabBarItems: {
    // backgroundColor: 'purple',
    paddingHorizontal: 24,
    // paddingVertical: ,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  tabBarItem: {
    padding: 16,
    paddingHorizontal: 24,
    // backgroundColor: 'purple',
  },
});

export default TabBar;
