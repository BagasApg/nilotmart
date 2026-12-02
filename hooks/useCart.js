import { useContext } from 'react';

import CartContext from '../helper/CartContext';

const useCart = () => useContext(CartContext);

export default useCart;
