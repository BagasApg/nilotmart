import { useContext } from 'react';

import ProductContext from '../helper/ProductContext';

const useProducts = () => useContext(ProductContext);

export default useProducts;
