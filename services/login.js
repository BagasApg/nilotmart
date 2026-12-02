import { BASE_URL } from '../config'

const login = async ({ username, password }) => {

  console.log(username, password)
  const response = await fetch(`${BASE_URL}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error || 'Something is wrong with the server. Sorry! Try again later.');

  }

  return await response.json();
};

export default { login };
