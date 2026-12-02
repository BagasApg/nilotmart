import { createContext, useState, useEffect } from 'react';
import { MAX_FETCH_RETRIES } from '../config';

import ProductService from '../services/products';

const ProductContext = createContext();

export default ProductContext;

export const ProductContextProvider = (props) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      for (let attempt = 1; attempt <= MAX_FETCH_RETRIES; attempt++) {

        try {
          console.log(`fetching products attempt : ${attempt}`);
          const data = await ProductService.getAll();

          setProducts(data)
          console.log('products fetched!');

          return
        } catch (err) {
          console.log(`attempt ${attempt} failed`, err.message)

          if (attempt === MAX_FETCH_RETRIES) {
            console.log('Failed to fetch products after retries')
          }
        }

        await new Promise(resolve => setTimeout(resolve, 2000))
      }
    }

    fetchProducts()
  }, []);

  return (
    <ProductContext.Provider value={{ products }}>
      {props.children}
    </ProductContext.Provider>
  );
};
