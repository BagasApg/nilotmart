import { createContext, useState, useEffect } from 'react';

import CartService from '../services/cart';


const CartContext = createContext();


export default CartContext;

export const CartContextProvider = (props) => {
  const [cart, setCart] = useState([]);

  // const addToCart = (item) => {
  //   const existedItem = cart.find((i) => i.productId === item.productId);
  //   if (!existedItem) {
  //     setCart(cart.concat(item));
  //     return;
  //   }
  //   setCart(
  //     cart.map((i) =>
  //       i.productId === item.productId ? { ...i, qty: i.qty + 1 } : i
  //     )
  //   );
  // };

  const addToCart = async (productId, qty) => {
    try {
      const data = await CartService.addItem(1, productId, qty)
      setCart(data)
    } catch (e) {


      console.log(e.message)
    }
  }

  const editQty = async (productId, qty) => {
    try {
      const data = await CartService.updateQty(productId, qty)
      console.log('masuk', productId, qty)


      setCart(data)
    } catch (err) {
      console.log(err.message)
    }

  }

  const deleteItem = async (productId) => {
    try {
      await CartService.removeItem(productId);

      setCart((prev) => prev.filter((item) => item.productId !== productId));
    } catch (err) {
      console.log(err);
    }
  };

  const load = async () => {
    try {
      const data = await CartService.getAll();
      console.log('cart fetched!');

      setCart(data);

    } catch (err) {
      console.log(err.message);
    }
  }

  useEffect(() => {
    load()
  }, []);

  const cartCount = cart.length


  return (
    <CartContext.Provider value={{ cart, addToCart, deleteItem, editQty, cartCount, reload: load }}>
      {props.children}
    </CartContext.Provider>
  );
};
