import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext()

export default AuthContext

export const useAuth = () => useContext(AuthContext)

export const AuthContextProvider = (props) => {
  const [user, setUser] = useState(null)

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {props.children}
    </AuthContext.Provider>
  )
}
