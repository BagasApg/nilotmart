import {BASE_URL} from '../config'

const getAll = async () => {
  const response = await fetch(`${BASE_URL}/api/products`);

  if (!response.ok) {
    throw new Error(
      'Something is wrong with the server. Sorry! Try again later.'
    );
  }

  const data = await response.json()

  return data.map(p => ({...p, image:`${BASE_URL}/images/products/${p.image}`}))

};

export default { getAll };
