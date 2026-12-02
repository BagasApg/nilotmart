import { BASE_URL } from '../config';

let token = null

const setToken = newToken => {
  token = `Bearer ${newToken}`
  console.log(token)
}

const getAll = async () => {
  const request = await fetch(`${BASE_URL}/api/cart`, { headers: { Authorization: token } });

  if (!request.ok) {
    throw new Error(
      'Something is wrong with the server. Sorry! Try again later.'
    );
  }

  const data = await request.json();

  // return data.map(p => ({...p, image:`${BASE_URL}/images/${p.image}`}))
  return data;
};

const addItem = async (id, productId, qty) => {
  const request = await fetch(`${BASE_URL}/api/cart/items`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify({ productId, qty })

  })
  return await request.json()

}

const updateQty = async (productId, qty) => {
  const request = await fetch(`${BASE_URL}/api/cart/items/${productId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify({ qty })
  });
  // console.log('masuk', id, productId, qty)
  console.log(`${BASE_URL}/api/cart/items/${productId} DENGAN QTY ${qty}`)

  return await request.json()
};

const removeItem = async (product_item) => {
  const request = await fetch(
    `${BASE_URL}/api/cart/items/${product_item}`,
    {
      method: 'DELETE',
      headers: { Authorization: token }
    }
  );

  if (!request.ok) {
    throw new Error(
      'Something is wrong with the server. Sorry! Try again laterss.'
    );
  }

  return await request.json();
};

export default { setToken, getAll, addItem, removeItem, updateQty };
